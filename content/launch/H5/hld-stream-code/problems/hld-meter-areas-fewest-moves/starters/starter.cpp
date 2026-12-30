#include <bits/stdc++.h>
using namespace std;

// For each partition the name of its worker from now on. In old, "" stands for a partition that nobody had.
vector<string> share(const vector<string>& old, const vector<string>& workers) {
    // TODO: a balanced list with the fewest moves
    return old;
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
