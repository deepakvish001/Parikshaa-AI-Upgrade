#include <bits/stdc++.h>
using namespace std;

long long bestShare(int k, const vector<string>& codes) {
    vector<array<int, 26>> children(1);
    children[0].fill(0);
    vector<int> cnt(1, 0);
    for (const string& code : codes) {
        int node = 0;
        for (char c : code) {
            int ch = c - 'a';
            if (!children[node][ch]) {
                children[node][ch] = cnt.size();
                children.push_back({});
                cnt.push_back(0);
            }
            node = children[node][ch];
            cnt[node]++;
        }
    }
    long long total = 0;
    for (size_t node = 1; node < cnt.size(); node++) {
        total += cnt[node] / 2;  // viz: node
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<string> codes(n);
    for (auto& c : codes) cin >> c;
    cout << bestShare(k, codes) << '\n';
    return 0;
}
