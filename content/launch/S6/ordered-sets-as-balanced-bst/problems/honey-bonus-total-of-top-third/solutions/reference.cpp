#include <bits/stdc++.h>
using namespace std;

// changes holds {word, v}. Return the bonus total after each change.
vector<long long> topThird(const vector<pair<string, int>>& changes) {
    multiset<int> top, rest;
    long long total = 0;
    vector<long long> answers;
    for (const auto& [word, v] : changes) {
        if (word == "add") {
            if (!top.empty() && v > *top.begin()) {
                top.insert(v);
                total += v;
            } else {
                rest.insert(v);
            }
        } else if (!top.empty() && v >= *top.begin()) {
            top.erase(top.find(v));
            total -= v;
        } else {
            rest.erase(rest.find(v));
        }
        size_t need = (top.size() + rest.size() + 2) / 3;
        while (top.size() < need) {
            auto it = prev(rest.end());
            total += *it;
            top.insert(*it);
            rest.erase(it);
        }
        while (top.size() > need) {
            auto it = top.begin();
            total -= *it;
            rest.insert(*it);
            top.erase(it);
        }
        answers.push_back(total);  // viz: total
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<string, int>> changes(q);
    for (auto& [word, v] : changes) cin >> word >> v;
    for (long long total : topThird(changes)) cout << total << '\n';
    return 0;
}
