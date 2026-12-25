#include <bits/stdc++.h>
using namespace std;

// Return {number of marks written, last mark}.
pair<int, long long> boardMarks(int n, long long d, const vector<long long>& jumps) {
    int written = 1;
    long long mark = jumps[0];
    for (int i = 1; i < n; i++) {
        if (jumps[i] - mark >= d) {  // viz: jump
            mark = jumps[i];
            written++;
        }
    }
    return {written, mark};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> jumps(n);
    for (auto& v : jumps) cin >> v;
    auto [written, mark] = boardMarks(n, d, jumps);
    cout << written << ' ' << mark << '\n';
    return 0;
}
