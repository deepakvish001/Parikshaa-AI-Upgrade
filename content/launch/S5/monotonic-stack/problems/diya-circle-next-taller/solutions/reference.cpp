#include <bits/stdc++.h>
using namespace std;

// For every diya i, the number of steps clockwise to the first strictly taller diya, or -1.
vector<int> stepsToTaller(const vector<long long>& h) {
    int n = h.size();
    vector<int> ans(n, -1);
    vector<int> st;  // indices still waiting for a taller diya; heights never go up from bottom to top
    // Walk the circle twice: k = 0 .. 2n-1 visits diya k % n. The second lap only answers, it never pushes.
    for (int k = 0; k < 2 * n; k++) {
        int i = k % n;
        while (!st.empty() && h[st.back()] < h[i]) {  // strictly taller: an equal diya is not an answer
            int top = st.back();
            st.pop_back();
            ans[top] = k - top;  // viz: answer
        }
        if (k < n) st.push_back(i);  // viz: push
    }
    return ans;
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
        vector<long long> h(n);
        for (auto& x : h) cin >> x;
        vector<int> ans = stepsToTaller(h);
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += to_string(ans[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
