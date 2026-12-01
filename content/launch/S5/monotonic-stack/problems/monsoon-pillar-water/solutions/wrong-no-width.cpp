#include <bits/stdc++.h>
using namespace std;

// Wrong: adds only the depth of each layer, as if every layer were one pillar wide.
// In 3 0 0 3 the layer over the two middle pillars is 2 wide, so the answer is 6, not 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> h(n);
        for (auto& x : h) cin >> x;
        long long water = 0;
        vector<int> st;
        for (int i = 0; i < n; i++) {
            while (!st.empty() && h[st.back()] < h[i]) {
                int bottom = st.back();
                st.pop_back();
                if (st.empty()) break;
                int left = st.back();
                water += min(h[left], h[i]) - h[bottom];
            }
            st.push_back(i);
        }
        cout << water << '\n';
    }
    return 0;
}
