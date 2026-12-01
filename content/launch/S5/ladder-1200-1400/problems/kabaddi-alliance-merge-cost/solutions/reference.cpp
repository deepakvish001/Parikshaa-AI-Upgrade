#include <bits/stdc++.h>
using namespace std;

// Greedy: a team that is not stronger than its two neighbours (a local minimum) should join the
// weaker of its two neighbours first, paying its strength times that neighbour's strength; after
// that it never matters again. A stack of strengths that fall from bottom to top finds every such
// team in one pass.
long long leastPrize(const vector<long long>& a) {
    vector<long long> st;
    long long total = 0;
    for (long long x : a) {
        while (!st.empty() && st.back() <= x) {
            long long mid = st.back();
            st.pop_back();
            total += mid * (st.empty() ? x : min(st.back(), x));  // viz: pop
        }
        st.push_back(x);  // viz: push
    }
    while (st.size() > 1) {
        long long mid = st.back();
        st.pop_back();
        total += mid * st.back();  // viz: final
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    cout << leastPrize(a) << "\n";
    return 0;
}
