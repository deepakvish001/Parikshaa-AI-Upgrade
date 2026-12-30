#include <bits/stdc++.h>
using namespace std;

// What a split did: the number that was split, the new number and where the new partition starts.
struct Split {
    int from, to, start;
};

class Ranges {
    public:
        Ranges(int limit) {
            // TODO: one partition, number 1, from 0 on
        }

        optional<Split> add(int meter) {
            return nullopt;
        }

        int find(int meter) {
            return 0;
        }

        vector<int> scan(int low, int high) {
            return {};
        }
};

// ---- The program around your class. ----
int main() {
    int q, limit;
    cin >> q >> limit;
    Ranges ranges(limit);
    for (int i = 1; i < q; i++) {
        string kind;
        int meter, high;
        cin >> kind >> meter;
        if (kind == "add") {
            optional<Split> s = ranges.add(meter);
            if (s) cout << "split " << s->from << " " << s->to << " " << s->start << "\n";
        } else if (kind == "find") {
            cout << meter << " " << ranges.find(meter) << "\n";
        } else {
            cin >> high;
            cout << "scan";
            for (int number : ranges.scan(meter, high)) cout << " " << number;
            cout << "\n";
        }
    }
}
