#include <bits/stdc++.h>
using namespace std;

long long arcColours(int n, const vector<int>& c) {
    vector<pair<int, int>> a(n);
    for (int i = 0; i < n; i++) a[i] = {c[i], i};
    sort(a.begin(), a.end());
    long long total = 0;
    for (int from = 0; from < n;) {
        int to = from;
        while (to < n && a[to].first == a[from].first) to++;
        total += (long long)n * n;
        int previous = a[to - 1].second - n;
        for (int i = from; i < to; i++) {
            long long gap = a[i].second - previous - 1;
            total -= gap * (gap + 1) / 2;  // viz: gap
            previous = a[i].second;
        }
        from = to;
    }
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << arcColours(n, c) << '\n';
    return 0;
}
