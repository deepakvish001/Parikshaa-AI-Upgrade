#include <bits/stdc++.h>
using namespace std;

// For each partition the name of its worker from now on. In old, "" stands for a partition that nobody had.
vector<string> share(const vector<string>& old, const vector<string>& workers) {
    unordered_map<string, int> held, room;
    for (const string& w : old) held[w]++;

    // Who holds the most now gets one of the larger counts.
    vector<string> by_held = workers;
    stable_sort(by_held.begin(), by_held.end(), [&](const string& a, const string& b) { return held[a] > held[b]; });
    size_t small = old.size() / workers.size(), larger = old.size() % workers.size();
    for (size_t i = 0; i < by_held.size(); i++) room[by_held[i]] = small + (i < larger ? 1 : 0);

    vector<string> shared = old;
    vector<size_t> homeless;
    for (size_t p = 0; p < old.size(); p++) {
        auto own = room.find(old[p]);
        if (own != room.end() && own->second > 0) own->second--;
        else homeless.push_back(p);
    }

    for (auto [w, free] : room) {
        for (; free > 0; free--) {
            shared[homeless.back()] = w;
            homeless.pop_back();
        }
    }
    return shared;
}

// ---- The program around your function. ----
int main() {
    string line;
    getline(cin, line);
    for (int q = stoi(line); q > 0; q--) {
        getline(cin, line);
        istringstream in(line);
        vector<string> workers, old;
        string w;
        while (in >> w && w != "|") workers.push_back(w);
        while (in >> w) old.push_back(w == "-" ? "" : w);
        vector<string> shared = share(old, workers);
        map<string, int> count;
        for (const string& name : workers) count[name] = 0;
        bool right = shared.size() == old.size();
        for (const string& name : shared) right = right && count.count(name);
        if (!right) {
            cout << "not a sharing\n";
            continue;
        }
        int moves = 0;
        for (size_t p = 0; p < old.size(); p++) {
            moves += shared[p] != old[p];
            count[shared[p]]++;
        }
        vector<int> counts;
        for (auto& [name, n] : count) counts.push_back(n);
        sort(counts.rbegin(), counts.rend());
        cout << "moves " << moves << " counts";
        for (int n : counts) cout << " " << n;
        cout << "\n";
    }
}
