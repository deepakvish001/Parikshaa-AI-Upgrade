#include <bits/stdc++.h>
using namespace std;

// len[i] and price[i] for i = 0..n-1. Return the smallest total price or -1.
long long cheapestString(int n, long long K, long long T, const vector<int>& len, const vector<int>& price) {
    const long long INF = 1LL << 60;
    int low = *min_element(len.begin(), len.end());
    int D = *max_element(len.begin(), len.end()) - low;
    T -= K * low;  // from now on a rod counts only its metres above the shortest one
    if (T < 0 || T > K * D) return -1;
    vector<long long> one(D + 1, INF);
    for (int i = 0; i < n; i++) one[len[i] - low] = min(one[len[i] - low], (long long)price[i]);
    auto middleOf = [&](long long rods) { return rods * (T / K) + rods * (T % K) / K; };
    int R = D + 1;  // best[j] is the price of `rods` rods with the total middle - R + j
    vector<long long> best(2 * R + 1, INF), grown(2 * R + 1);
    best[R] = 0;
    long long rods = 0;
    int top = 0;
    while (K >> (top + 1)) top++;
    for (; rods < K; rods++) {
        int move = (int)(middleOf(rods + 1) - middleOf(rods));
        for (int j = 0; j <= 2 * R; j++) {
            int u = move + j;
            long long low1 = INF;
            for (int x = max(0, u - 2 * R); x <= min(D, u); x++) low1 = min(low1, best[u - x] + one[x]);
            grown[j] = low1;
        }
        best = grown;
    }
    for (int bit = -1; bit >= 0; bit--) {
        // two halves with the places i and t - i
        int shift = (int)(middleOf(2 * rods) - 2 * middleOf(rods)) + R;
        for (int j = 0; j <= 2 * R; j++) {
            int t = shift + j;
            long long low2 = INF;
            for (int i = max(0, t - 2 * R); i <= t / 2; i++) low2 = min(low2, best[i] + best[t - i]);
            grown[j] = low2;
        }
        rods *= 2;
        if (K >> bit & 1) {
            // the rod is x metres long: it comes from the place u - x
            best = grown;
            shift = (int)(middleOf(rods + 1) - middleOf(rods));
            for (int j = 0; j <= 2 * R; j++) {
                int u = shift + j;
                long long low1 = INF;
                for (int x = max(0, u - 2 * R); x <= min(D, u); x++) low1 = min(low1, best[u - x] + one[x]);
                grown[j] = low1;
            }
            rods++;
        }
        best = grown;  // viz: digit
    }
    return best[R] < INF ? best[R] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long K, T;
    cin >> n >> K >> T;
    vector<int> len(n), price(n);
    for (int i = 0; i < n; i++) cin >> len[i] >> price[i];
    cout << cheapestString(n, K, T, len, price) << '\n';
    return 0;
}
