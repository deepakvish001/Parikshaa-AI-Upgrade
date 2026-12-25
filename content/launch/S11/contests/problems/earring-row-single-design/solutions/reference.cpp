#include <bits/stdc++.h>
using namespace std;

// design[0..n-1]; queries holds (l, r), positions from 1. Return q answers.
vector<int> lonelyDesigns(int n, const vector<int>& design, int q, const vector<pair<int, int>>& queries) {
    mt19937_64 random(chrono::steady_clock::now().time_since_epoch().count());
    unordered_map<int, unsigned long long> tag;
    unordered_map<unsigned long long, int> name;
    vector<unsigned long long> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) {
        auto it = tag.find(design[i]);
        if (it == tag.end()) {
            unsigned long long t = random();
            it = tag.emplace(design[i], t).first;
            name[t] = design[i];
        }
        prefix[i + 1] = prefix[i] ^ it->second;
    }
    vector<int> answers;
    for (auto [l, r] : queries) {
        unsigned long long mix = prefix[r] ^ prefix[l - 1];
        auto found = name.find(mix);
        answers.push_back(mix == 0 ? 0 : found == name.end() ? -1 : found->second);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> design(n);
    for (int& x : design) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int a : lonelyDesigns(n, design, q, queries)) cout << a << '\n';
    return 0;
}
