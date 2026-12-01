#include <bits/stdc++.h>
using namespace std;

// The first day k (counted from 1) with days i < j < k and a[i] < a[k] < a[j]; -1 if none.
int firstSettleDay(const vector<int>& a) {
    int n = a.size();
    vector<int> low(n);  // low[j] = the lowest price before day j (only read for days on the stack)
    int lowest = INT_MAX;  // the lowest price before day k
    vector<int> st;  // possible peaks j; prices strictly fall from bottom to top
    for (int k = 0; k < n; k++) {
        // A peak not above a[k] cannot help day k. Day k is a better peak for every later day:
        // it is at least as high, and the lowest price before it is at most as low.
        while (!st.empty() && a[st.back()] <= a[k]) {
            st.pop_back();  // viz: pop
        }
        // Now every peak on the stack is above a[k]. The top has the lowest low (the latest day).
        if (!st.empty() && low[st.back()] < a[k]) {
            return k + 1;  // viz: found
        }
        low[k] = lowest;
        st.push_back(k);  // viz: push
        lowest = min(lowest, a[k]);
    }
    return -1;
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
        for (auto& x : a) cin >> x;
        out += to_string(firstSettleDay(a));
        out += '\n';
    }
    cout << out;
    return 0;
}
