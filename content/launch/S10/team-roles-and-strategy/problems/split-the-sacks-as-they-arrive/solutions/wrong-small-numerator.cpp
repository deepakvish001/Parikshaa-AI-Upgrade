#include <bits/stdc++.h>
using namespace std;

// a[i], b[i]: minutes of the two members for lot i+1. Return (p, q) for every arrival.
vector<pair<long long, long long>> splitTimes(const vector<int>& a, const vector<int>& b) {
    int n = a.size();
    vector<int> order(n), rank_of(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int x, int y) { return a[x] * b[y] < a[y] * b[x]; });
    for (int k = 0; k < n; k++) rank_of[order[k]] = k + 1;
    vector<long long> treeA(n + 1, 0), treeB(n + 1, 0);
    int top = 1;
    while (top * 2 <= n) top *= 2;
    long long totalB = 0;
    vector<pair<long long, long long>> answer;
    for (int i = 0; i < n; i++) {
        for (int k = rank_of[i]; k <= n; k += k & -k) {
            treeA[k] += a[i];
            treeB[k] += b[i];
        }
        totalB += b[i];
        int pos = 0;
        long long first = 0, second = 0;
        for (int step = top; step > 0; step /= 2) {
            if (pos + step <= n && first + second + treeA[pos + step] + treeB[pos + step] < totalB) {
                pos += step;
                first += treeA[pos];
                second += treeB[pos];
            }
        }
        int j = order[pos];
        long long p = (int)first * b[j] + a[j] * (int)(totalB - second);
        long long q = a[j] + b[j];
        long long g = __gcd(p, q);
        answer.push_back({p / g, q / g});  // viz: time
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    for (auto [p, q] : splitTimes(a, b)) cout << p << ' ' << q << '\n';
    return 0;
}
