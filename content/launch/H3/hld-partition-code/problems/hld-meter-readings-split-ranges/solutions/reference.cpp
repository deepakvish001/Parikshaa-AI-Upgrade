#include <bits/stdc++.h>
using namespace std;

// What a split did: the number that was split, the new number and where the new partition starts.
struct Split {
    int from, to, start;
};

class Ranges {
    struct Partition {
        int number;
        set<int> meters;
    };

    int limit;
    map<int, Partition> by_start;

    // The partition that covers this number.
    map<int, Partition>::iterator covering(int meter) { return prev(by_start.upper_bound(meter)); }

public:
    Ranges(int limit) : limit(limit) { by_start[0] = {1, {}}; }

    optional<Split> add(int meter) {
        auto& [number, meters] = covering(meter)->second;
        meters.insert(meter);
        if ((int)meters.size() <= limit) return nullopt;
        auto middle = next(meters.begin(), meters.size() / 2);
        int start = *middle, fresh = by_start.size() + 1;
        by_start[start] = {fresh, set<int>(middle, meters.end())};
        meters.erase(middle, meters.end());
        return Split{number, fresh, start};
    }

    int find(int meter) { return covering(meter)->second.number; }

    vector<int> scan(int low, int high) {
        vector<int> numbers;
        for (auto p = covering(low); p != by_start.end() && p->first <= high; p++) numbers.push_back(p->second.number);
        return numbers;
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
