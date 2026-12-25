#include <bits/stdc++.h>
using namespace std;

vector<int> bestPartner(int m, const vector<int>& a, const vector<int>& f, const vector<int>& v) {
    int size = 1 << m;
    vector<int> top(size, 0), who(size, 0), other(size, 0);
    for (size_t i = 0; i < a.size(); i++) {
        int x = a[i], g = f[i], w = v[i];
        if (w > top[x]) {
            if (who[x] != g) other[x] = top[x];
            top[x] = w;
            who[x] = g;
        } else if (g != who[x] && w > other[x]) other[x] = w;
    }
    for (int bit = 0; bit < m; bit++) {
        for (int t = 0; t < size; t++) {
            if (!(t >> bit & 1)) continue;
            int s = t ^ (1 << bit);
            int w = top[s], g = who[s];
            if (!w) continue;
            if (w > top[t]) {
                int rest = who[t] != g ? top[t] : other[t];
                other[t] = rest > other[s] ? rest : other[s];
                top[t] = w;
                who[t] = g;
            } else {
                int rest = g != who[t] ? w : other[s];
                if (rest > other[t]) other[t] = rest;
            }
        }
    }
    vector<int> out;
    for (size_t i = 0; i < a.size(); i++) {
        int t = (size - 1) ^ a[i];
        int price = who[t] != f[i] ? top[t] : other[t];  // viz: ask
        out.push_back(price ? price : -1);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), f(n), v(n);
    for (int& x : a) cin >> x;
    for (int& x : f) cin >> x;
    for (int& x : v) cin >> x;
    for (int x : bestPartner(m, a, f, v)) cout << x << ' ';
    cout << '\n';
    return 0;
}
