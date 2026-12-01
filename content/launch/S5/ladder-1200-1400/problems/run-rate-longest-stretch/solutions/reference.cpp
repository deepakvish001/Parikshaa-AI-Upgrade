#include <bits/stdc++.h>
using namespace std;

// Subtract the target from every match day: a stretch has average >= target exactly when its sum of
// (r - target) is >= 0, that is, when P[j] >= P[i] for prefix sums P. We want the widest such pair
// i < j. Only prefix positions lower than everything before them can be the best start; they form
// a falling stack. Then j walks from the right end and pops every start it can use.
int longestStretch(const vector<long long>& r, long long target) {
    int n = r.size();
    vector<long long> p(n + 1, 0);
    for (int i = 0; i < n; i++) p[i + 1] = p[i] + r[i] - target;
    vector<int> st;
    for (int i = 0; i <= n; i++) {
        if (st.empty() || p[i] < p[st.back()]) {
            st.push_back(i);  // viz: push
        }
    }
    int best = 0;
    for (int j = n; j >= 1; j--) {
        while (!st.empty() && p[st.back()] <= p[j]) {
            int i = st.back();
            st.pop_back();
            best = max(best, j - i);  // viz: match
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    cin >> n >> target;
    vector<long long> r(n);
    for (auto& v : r) cin >> v;
    cout << longestStretch(r, target) << "\n";
    return 0;
}
