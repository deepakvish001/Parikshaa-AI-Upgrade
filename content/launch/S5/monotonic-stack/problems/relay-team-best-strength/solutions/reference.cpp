#include <bits/stdc++.h>
using namespace std;

// Strength of a squad = (weakest stamina) * (total stamina). For each player i, take the widest
// squad in which s[i] is the weakest: it runs between the nearest strictly smaller player on each side.
// The total can reach 10^11 and the strength 10^17: long long.
long long bestStrength(const vector<int>& s) {
    int n = s.size();
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + s[i];
    vector<int> left(n), right(n), st;
    st.reserve(n);
    for (int i = 0; i < n; i++) {
        while (!st.empty() && s[st.back()] >= s[i]) st.pop_back();
        left[i] = st.empty() ? -1 : st.back();
        st.push_back(i);
    }
    st.clear();
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && s[st.back()] >= s[i]) st.pop_back();
        right[i] = st.empty() ? n : st.back();
        st.push_back(i);
    }
    long long best = 0;
    for (int i = 0; i < n; i++) {
        long long total = pre[right[i]] - pre[left[i] + 1];
        long long strength = (long long)s[i] * total;  // viz: window
        best = max(best, strength);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (auto& v : s) cin >> v;
    cout << bestStrength(s) << '\n';
    return 0;
}
