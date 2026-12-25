#include <bits/stdc++.h>
using namespace std;

// Order i is worth v[i], loses d[i] each minute and needs t[i] stove minutes; T minutes of stove.
long long mostMoney(const vector<long long>& v, const vector<long long>& d, const vector<int>& t, int T) {
    int n = v.size();
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return t[a] * d[b] < t[b] * d[a]; });
    const long long LOW = -1000000000000000000LL;
    vector<int> plain(T + 1, -2000000000), boxed(T + 1, -2000000000);
    plain[0] = 0;
    long long top = 0;
    for (int i : order) {
        int need = t[i];
        for (int j = T; j >= 0; j--) {
            boxed[j] = std::max(boxed[j], (int)(plain[j] + v[i]));
            if (j >= need) {
                long long gain = v[i] - d[i] * j;
                boxed[j] = std::max(boxed[j], (int)(boxed[j - need] + gain));
                plain[j] = std::max(plain[j], (int)(plain[j - need] + gain));
            }
        }
        for (int j = 0; j <= T; j++) top = std::max(top, (long long)std::max(plain[j], boxed[j]));  // viz: dish
    }
    return top;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<long long> v(n), d(n);
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> v[i] >> d[i] >> t[i];
    cout << mostMoney(v, d, t, T) << '\n';
    return 0;
}
