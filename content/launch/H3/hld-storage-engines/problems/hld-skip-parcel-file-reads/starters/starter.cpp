#include <bits/stdc++.h>
using namespace std;

// Takes a parcel number, returns one place.
using Hash = function<int(int)>;

class ParcelFilter {
public:
    ParcelFilter(int places, const vector<Hash>& hashes) {
        // TODO: the marks, all off
    }

    void add(int parcel) {
    }

    bool maybe(int parcel) {
        return true;
    }

    int marked() {
        return 0;
    }

    void rebuild(const vector<int>& parcels) {
    }
};

// ---- The program around your class. ----
int main() {
    int q, places, k;
    cin >> q >> places >> k;
    vector<Hash> hashes;
    for (int i = 0; i < k; i++) {
        long long a, b;
        cin >> a >> b;
        hashes.push_back([=](int parcel) { return int((a * parcel + b) % places); });
    }

    ParcelFilter guard(places, hashes);
    set<int> file;
    for (int i = 1 + k; i < q; i++) {
        string kind;
        int parcel;
        cin >> kind;
        if (kind == "clean") {
            guard.rebuild(vector<int>(file.begin(), file.end()));
        } else if (kind == "marked") {
            cout << guard.marked() << "\n";
        } else {
            cin >> parcel;
            if (kind == "add") {
                file.insert(parcel);
                guard.add(parcel);
            } else if (kind == "gone") {
                file.erase(parcel);
            } else if (guard.maybe(parcel)) {
                cout << (file.count(parcel) ? "found\n" : "wasted read\n");
            } else {
                cout << (file.count(parcel) ? "lost\n" : "no read\n");
            }
        }
    }
}
