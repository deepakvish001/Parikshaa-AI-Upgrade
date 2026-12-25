#include <bits/stdc++.h>
using namespace std;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % 1000000007)
        if (e & 1) r = r * b % 1000000007;
    return r;
}

long long countSingleTop(const vector<int>& a) {
    const long long M = 1000000007;
    int top = *max_element(a.begin(), a.end());
    vector<int> ends(top + 1, 0);
    for (int x : a) ends[x]++;
    long long tall = a.size(), low = 1, total = 0;
    for (int v = 1; v <= top; v++) {
        total = (total + tall * power(v - 1, tall - 1) % M * low) % M;  // viz: height
        tall -= ends[v];
        low = (int)(low * power(v, ends[v]));
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countSingleTop(a) << '\n';
    return 0;
}
