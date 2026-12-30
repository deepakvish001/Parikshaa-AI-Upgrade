#include <bits/stdc++.h>
using namespace std;

// A pair of a run.
struct Rate {
    string crop;
    int rate;
};

class Disk {
    vector<unordered_map<string, int>> runs;

public:
    int looks = 0;

    void write(const vector<Rate>& pairs) {
        for (size_t i = 1; i < pairs.size(); i++) {
            if (pairs[i - 1].crop >= pairs[i].crop) {
                cout << "run not sorted\n";
                break;
            }
        }
        runs.emplace_back();
        for (auto& [crop, rate] : pairs) runs.back()[crop] = rate;
    }

    // The crop's rate in this run, or nullopt.
    optional<int> look(int run, const string& crop) {
        looks++;
        auto it = runs.at(run).find(crop);
        if (it == runs[run].end()) return nullopt;
        return it->second;
    }
};

class RateStore {
    size_t limit;
    Disk& disk;
    map<string, int> table;
    vector<pair<string, string>> ends;  // the first and the last crop of each run

public:
    RateStore(int limit, Disk& disk) : limit(limit), disk(disk) {}

    void put(const string& crop, int rate) {
        table[crop] = rate;
        if (table.size() < limit) return;
        vector<Rate> run;
        for (auto& [name, value] : table) run.push_back({name, value});
        disk.write(run);
        ends.push_back({run.front().crop, run.back().crop});
        table.clear();
    }

    optional<int> get(const string& crop) {
        if (auto it = table.find(crop); it != table.end()) return it->second;
        for (int run = (int)ends.size() - 1; run >= 0; run--) {
            auto& [first, last] = ends[run];
            if (crop < first || crop > last) continue;
            if (auto rate = disk.look(run, crop)) return rate;
        }
        return nullopt;
    }
};

// ---- The program around your class. ----
int main() {
    int q, limit;
    cin >> q >> limit;
    Disk disk;
    RateStore store(limit, disk);
    for (int i = 1; i < q; i++) {
        string kind, crop;
        cin >> kind >> crop;
        if (kind == "put") {
            int rate;
            cin >> rate;
            store.put(crop, rate);
            continue;
        }
        disk.looks = 0;
        optional<int> rate = store.get(crop);
        cout << (rate ? to_string(*rate) : "none") << " " << disk.looks << "\n";
    }
}
