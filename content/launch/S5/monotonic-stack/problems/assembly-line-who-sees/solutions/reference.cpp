#include <bits/stdc++.h>
using namespace std;

// ans[i] = how many students to the right student i can see. i sees j if everybody between
// them is strictly shorter than both h[i] and h[j].
vector<int> countVisible(const vector<int>& h) {
    int n = h.size();
    vector<int> ans(n, 0);
    // Going from right to left, the stack holds the students that someone further left could
    // still see: from top to bottom their heights strictly go up.
    vector<int> st;
    for (int i = n - 1; i >= 0; i--) {
        int seen = 0;
        while (!st.empty() && h[st.back()] < h[i]) {
            // i sees this shorter student, and nobody left of i will: i blocks the view.
            st.pop_back();
            seen += 1;  // viz: pop
        }
        if (!st.empty()) {
            seen += 1;  // the first student at least as tall as i: seen, and the view stops there
            if (h[st.back()] == h[i]) {
                // Same height as i: hidden from everybody left of i, so it leaves the stack.
                st.pop_back();  // viz: equal
            }
        }
        ans[i] = seen;  // viz: done
        st.push_back(i);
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
        vector<int> h(n);
        for (auto& x : h) cin >> x;
        vector<int> ans = countVisible(h);
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += to_string(ans[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
