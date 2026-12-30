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
public:
    RateStore(int limit, Disk& disk) {
        // TODO: the memory table, and what you keep about each run
    }

    void put(const string& crop, int rate) {
    }

    optional<int> get(const string& crop) {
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
