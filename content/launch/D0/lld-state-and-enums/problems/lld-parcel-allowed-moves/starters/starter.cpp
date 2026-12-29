#include <bits/stdc++.h>
using namespace std;

enum class Status { BOOKED, PICKED, HUB, OUT, DELIVERED, RETURNED, CANCELLED };

class Parcel {
public:
    Status status() const { return Status::BOOKED; } // TODO
    bool moveTo(Status status) { return false; }
    int moves() const { return 0; }
    vector<Status> nextStatuses() const { return {}; }
    bool isClosed() const { return false; }
};

// ---- The program around your class. ----
int main() {
    const vector<string> names = {"BOOKED", "PICKED", "HUB", "OUT", "DELIVERED", "RETURNED", "CANCELLED"};
    map<string, Parcel> parcels;
    int q;
    cin >> q;
    while (q--) {
        string command, name;
        cin >> command >> name;
        Parcel& parcel = parcels[name];
        if (command == "new") parcel = Parcel();
        else if (command == "move") {
            string word;
            cin >> word;
            auto wanted = static_cast<Status>(find(names.begin(), names.end(), word) - names.begin());
            cout << (parcel.moveTo(wanted) ? "yes" : "no") << "\n";
        } else if (command == "status") {
            cout << names[static_cast<int>(parcel.status())] << " " << parcel.moves() << "\n";
        } else if (command == "closed") cout << (parcel.isClosed() ? "yes" : "no") << "\n";
        else {
            auto&& got = parcel.nextStatuses();
            string text;
            for (Status s : got) text += (text.empty() ? "" : " ") + names[static_cast<int>(s)];
            cout << (text.empty() ? "-" : text) << "\n";
            got.clear();
        }
    }
}
