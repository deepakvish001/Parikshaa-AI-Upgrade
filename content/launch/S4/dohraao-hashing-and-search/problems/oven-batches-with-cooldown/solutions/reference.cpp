#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long c;
    cin >> n >> c;
    // freq[t] = how many batches of type t are ordered
    unordered_map<long long, long long> freq;
    freq.reserve(2 * n);
    for (int i = 0; i < n; i++) {
        long long t;
        cin >> t;
        freq[t]++;   // viz: count
    }
    long long top = 0, ties = 0;   // the most batches of any 1 type, and how many types have that many
    for (auto& [t, f] : freq) {
        if (f > top) {
            top = f;
            ties = 1;
        } else if (f == top) {
            ties++;
        }
    }
    // top - 1 full rounds of c + 1 minutes, then 1 last minute for each type with top batches
    long long frame = (top - 1) * (c + 1) + ties;   // viz: frame
    long long ans = max((long long)n, frame);   // viz: answer
    cout << ans << "\n";
    return 0;
}
