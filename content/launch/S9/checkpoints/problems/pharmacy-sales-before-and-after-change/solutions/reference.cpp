#include <bits/stdc++.h>
using namespace std;

static int d[100005];
static long long extra_ = 0;
static void change(int code, int by) {
    int old = d[code];
    d[code] = old + by;
    extra_ += (old + by > 0 ? old + by : 0) - (old > 0 ? old : 0);
}
// a[0..n-1] are the codes. Return {smallest difference, number of moments with it}.
pair<long long, int> calmest(int n, int w, const vector<int>& a) {
    for (int i = 0; i < w; i++) {
        change(a[i], -1);
        change(a[i + w], 1);
    }
    long long best = extra_;
    int times = 1;
    for (int p = w + 1; p <= n - w; p++) {
        change(a[p - w - 1], 1);
        change(a[p - 1], -2);
        change(a[p + w - 1], 1);  // viz: slide
        if (extra_ < best) {
            best = extra_;
            times = 1;
        } else if (extra_ == best) {
            times++;
        }
    }
    return {best, times};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [best, times] = calmest(n, w, a);
    cout << best << ' ' << times << '\n';
    return 0;
}
