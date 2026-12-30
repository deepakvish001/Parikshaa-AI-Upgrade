#include <bits/stdc++.h>
using namespace std;

// Takes a parcel number, returns one place.
using Hash = function<int(int)>;

class ParcelFilter {
    vector<Hash> hashes;
    vector<bool> marks;

public:
    ParcelFilter(int places, const vector<Hash>& hashes) : hashes(hashes), marks(places) {}

    void add(int parcel) {
        for (auto& hash : hashes) marks[hash(parcel)] = true;
    }

    bool maybe(int parcel) {
        return all_of(hashes.begin(), hashes.end(), [&](auto& hash) { return marks[hash(parcel)]; });
    }

    int marked() { return count(marks.begin(), marks.end(), true); }

    void rebuild(const vector<int>& parcels) {
        marks.assign(marks.size(), false);
        for (int parcel : parcels) add(parcel);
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
