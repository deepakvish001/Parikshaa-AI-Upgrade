#include <bits/stdc++.h>
using namespace std;

// Wrong: never checks that the siding is empty at the end. When some coaches can never
// leave in the asked order, it still prints the moves it made, instead of NO.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> p(n);
        for (auto& x : p) cin >> x;
        vector<int> st;
        string moves;
        int j = 0;
        for (int i = 1; i <= n; i++) {
            st.push_back(i);
            moves += 'I';
            while (!st.empty() && st.back() == p[j]) {
                st.pop_back();
                moves += 'O';
                j++;
            }
        }
        cout << moves << '\n';
    }
    return 0;
}
