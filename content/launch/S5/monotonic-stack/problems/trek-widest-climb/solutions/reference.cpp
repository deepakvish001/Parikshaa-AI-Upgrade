#include <bits/stdc++.h>
using namespace std;

// A climb is i < j with a[i] <= a[j]. Only a checkpoint lower than every checkpoint before it can be
// the best start, so the stack keeps those: values strictly falling from bottom to top.
int widestClimb(const vector<int>& a) {
    int n = a.size();
    vector<int> st;
    for (int i = 0; i < n; i++) {
        if (st.empty() || a[i] < a[st.back()]) {
            st.push_back(i);  // viz: start
        }
    }
    int best = 0;
    // Walk the ends from the right. A start popped by end j is done: any later end is to the left of j.
    for (int j = n - 1; j >= 0; j--) {
        while (!st.empty() && a[st.back()] <= a[j]) {
            best = max(best, j - st.back());
            st.pop_back();  // viz: pair
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto& v : a) cin >> v;
        out += to_string(widestClimb(a));
        out += '\n';
    }
    cout << out;
    return 0;
}
