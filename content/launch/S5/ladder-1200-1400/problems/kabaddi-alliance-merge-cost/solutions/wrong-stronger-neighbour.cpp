#include <bits/stdc++.h>
using namespace std;

// Bug: a weak team joins its STRONGER neighbour instead of the weaker one, so it pays more than it
// has to. On 9 3 6 it pays 3 * 9 + 6 * 9 = 81 instead of 3 * 6 + 6 * 9 = 72.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    vector<long long> st;
    long long total = 0;
    for (long long x : a) {
        while (!st.empty() && st.back() <= x) {
            long long mid = st.back();
            st.pop_back();
            total += mid * (st.empty() ? x : max(st.back(), x));
        }
        st.push_back(x);
    }
    while (st.size() > 1) {
        long long mid = st.back();
        st.pop_back();
        total += mid * st.back();
    }
    cout << total << "\n";
    return 0;
}
