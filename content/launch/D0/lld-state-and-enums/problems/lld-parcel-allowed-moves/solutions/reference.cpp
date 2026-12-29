#include <bits/stdc++.h>
using namespace std;

enum class Status { BOOKED, PICKED, HUB, OUT, DELIVERED, RETURNED, CANCELLED };

class Parcel {
    Status now = Status::BOOKED;
    int made = 0;

    static const vector<Status>& allowedFrom(Status status) {
        static const map<Status, vector<Status>> table = {
            {Status::BOOKED, {Status::PICKED, Status::CANCELLED}},
            {Status::PICKED, {Status::HUB}},
            {Status::HUB, {Status::OUT}},
            {Status::OUT, {Status::HUB, Status::DELIVERED, Status::RETURNED}},
            {Status::DELIVERED, {}},
            {Status::RETURNED, {}},
            {Status::CANCELLED, {}}};
        return table.at(status);
    }

public:
    Status status() const { return now; }
    bool moveTo(Status status) {
        const auto& allowed = allowedFrom(now);
        if (find(allowed.begin(), allowed.end(), status) == allowed.end()) return false;
        now = status;
        made++;
        return true;
    }
    int moves() const { return made; }
    vector<Status> nextStatuses() const { return allowedFrom(now); }
    bool isClosed() const { return allowedFrom(now).empty(); }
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
