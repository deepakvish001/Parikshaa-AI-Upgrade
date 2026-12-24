#include <bits/stdc++.h>
using namespace std;

pair<int, int> widestPosition(const vector<string>& codes) {
    size_t total = 0;
    for (const string& c : codes) total += c.size();
    vector<array<int, 26>> children(1);
    children[0].fill(0);
    vector<int> perDepth(total + 1, 0);
    for (const string& code : codes) {
        int node = 0;
        for (size_t d = 1; d <= code.size(); d++) {
            int ch = code[d - 1] - 'a';
            if (!children[node][ch]) {
                children[node][ch] = children.size();
                children.push_back({});
                perDepth[d]++;  // viz: grow
            }
            node = children[node][ch];
        }
    }
    int best = 1;
    for (size_t d = 2; d <= total; d++) {
        if (perDepth[d] && perDepth[d] >= perDepth[best]) best = d;
    }
    return {best, perDepth[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> codes(n);
    for (auto& c : codes) cin >> c;
    auto [d, c] = widestPosition(codes);
    cout << d << ' ' << c << '\n';
    return 0;
}
