#include <bits/stdc++.h>
using namespace std;

// weight w[i], load limit c[i], height h[i]. Return the greatest tower height.
int tallestStack(int n, const vector<int>& w, const vector<int>& c, const vector<int>& h) {
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return (long long)w[x] + c[x] < (long long)w[y] + c[y]; });
    int total = accumulate(h.begin(), h.end(), 0);
    const long long big = LLONG_MAX / 4;
    vector<long long> light(total + 1, big);
    light[0] = 0;
    int reach = 0;
    for (int i : order) {
        for (int height = reach; height >= 0; height--) {
            long long v = light[height];
            if (v <= c[i]) light[height + h[i]] = min(light[height + h[i]], v + w[i]);
        }
        reach += h[i];  // viz: platform
    }
    while (light[total] == big) total--;
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<int> w(n), c(n), h(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> c[i] >> h[i];
    cout << tallestStack(n, w, c, h) << '\n';
    return 0;
}
