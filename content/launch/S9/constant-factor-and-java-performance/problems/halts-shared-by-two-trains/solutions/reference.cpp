#include <bits/stdc++.h>
using namespace std;

// halts[i] is the list of stations of train i + 1. Return the answers of the questions.
vector<int> sharedHalts(vector<vector<int>>& halts, const vector<int>& x, const vector<int>& y) {
    for (auto& h : halts) sort(h.begin(), h.end());
    unordered_map<long long, int> done;
    done.reserve(2 * x.size());
    vector<int> answers;
    for (size_t j = 0; j < x.size(); j++) {
        int a = std::min(x[j], y[j]), b = std::max(x[j], y[j]);
        long long key = a * 100000LL + b;
        auto found = done.find(key);
        if (found == done.end()) {
            const vector<int>* small = &halts[a - 1];
            const vector<int>* large = &halts[b - 1];
            if (small->size() > large->size()) swap(small, large);
            int count_shared = 0;
            for (int s : *small) count_shared += binary_search(large->begin(), large->end(), s);
            found = done.emplace(key, count_shared).first;
        }
        answers.push_back(found->second);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<vector<int>> halts(m);
    for (auto& h : halts) {
        int k;
        cin >> k;
        h.resize(k);
        for (int& s : h) cin >> s;
    }
    vector<int> x(q), y(q);
    for (int j = 0; j < q; j++) cin >> x[j] >> y[j];
    for (int answer : sharedHalts(halts, x, y)) cout << answer << '\n';
    return 0;
}
