#include <bits/stdc++.h>
using namespace std;

static int findRoot(vector<int>& parent, vector<long long>& shift, int x, long long& total) {
    total = 0;
    while (parent[x] != x) { total += shift[x]; x = parent[x]; }
    return x;
}
// lines holds {kind, a, b, d}; d is 0 for a question. Return the output lines joined by '\n'.
string wheelLog(int n, const vector<array<int, 4>>& lines) {
    vector<int> parent(n + 1), size_(n + 1, 1);
    vector<long long> shift(n + 1, 0);
    iota(parent.begin(), parent.end(), 0);
    long long g = 0;
    string out;
    for (const auto& line : lines) {
        long long pa, pb;
        int ra = findRoot(parent, shift, line[1], pa);
        int rb = findRoot(parent, shift, line[2], pb);
        if (line[0] == 1) {
            long long w = (int)(pa + line[3] - pb);
            if (ra == rb) {
                g = __gcd(g, llabs(w));  // viz: note
            } else {
                if (size_[ra] < size_[rb]) { swap(ra, rb); w = -w; }
                parent[rb] = ra;
                shift[rb] = w;
                size_[ra] += size_[rb];
            }
            out += to_string(g);
        } else if (ra != rb) {
            out += "?";
        } else {
            long long diff = pb - pa;
            if (g) diff = (diff % g + g) % g;
            out += to_string(diff);  // viz: ask
        }
        out += '\n';
    }
    if (!out.empty()) out.pop_back();
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 4>> lines(q);
    for (auto& line : lines) {
        cin >> line[0] >> line[1] >> line[2];
        line[3] = 0;
        if (line[0] == 1) cin >> line[3];
    }
    cout << wheelLog(n, lines) << '\n';
    return 0;
}
