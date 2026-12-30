#include <bits/stdc++.h>
using namespace std;

// How many points, and their sum.
struct Total {
    int count;
    long long sum;
};

class Store {
    struct Point {
        int at, value;
    };

    // One block of one series; a shrunk block has no points left, only their count and sum.
    struct Block {
        int count = 0;
        long long sum = 0;
        vector<Point> points;
    };

    int size, most;
    map<string, map<int, Block>> series;  // name -> its blocks by number
    int open_from = 0;                    // the first block that is not shrunk

public:
    Store(int size, int most) : size(size), most(most) {}

    bool add(const string& name, int at, int value) {
        int number = at / size;
        if (number < open_from || (!series.count(name) && (int)series.size() >= most)) return false;
        Block& block = series[name][number];
        block.count++;
        block.sum += value;
        block.points.push_back({at, value});
        return true;
    }

    int shrink(int before) {
        open_from = max(open_from, before / size);
        int held = 0;
        for (auto& [name, blocks] : series) {
            for (auto& [number, block] : blocks) {
                if (number < open_from) block.points.clear();
                held += number < open_from ? 1 : block.count;
            }
        }
        return held;
    }

    Total total(const string& name, int start, int end) {
        Total t{0, 0};
        auto found = series.find(name);
        if (found == series.end()) return t;
        // Only the blocks that the range touches.
        for (auto it = found->second.lower_bound(start / size); it != found->second.end(); ++it) {
            auto& [number, block] = *it;
            int first = number * size;
            if (first >= end) break;
            if (start <= first && (number < open_from || first + size <= end)) {
                t.count += block.count;
                t.sum += block.sum;
                continue;
            }
            for (auto [at, value] : block.points)
                if (start <= at && at < end) t.count++, t.sum += value;
        }
        return t;
    }

    bool alarm(const string& name, int limit, int minutes, int now) {
        for (int minute = now / 60 - minutes; minute < now / 60; minute++) {
            auto [count, sum] = total(name, 60 * minute, 60 * minute + 60);
            if (count == 0 || sum <= (long long)limit * count) return false;
        }
        return true;
    }
};

// ---- The program around your class. ----
int main() {
    int q, size, most;
    cin >> q >> size >> most;
    Store store(size, most);
    for (int i = 1; i < q; i++) {
        string what, name;
        int a, b, c;
        cin >> what;
        if (what == "add") {
            cin >> name >> a >> b;
            cout << (store.add(name, a, b) ? "stored\n" : "refused\n");
        } else if (what == "shrink") {
            cin >> a;
            cout << store.shrink(a) << "\n";
        } else if (what == "total") {
            cin >> name >> a >> b;
            auto [count, sum] = store.total(name, a, b);
            cout << count << " " << sum << "\n";
        } else {
            cin >> name >> a >> b >> c;
            cout << (store.alarm(name, a, b, c) ? "ring\n" : "quiet\n");
        }
    }
}
