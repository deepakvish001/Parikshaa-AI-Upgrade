#include <bits/stdc++.h>
using namespace std;

// Coaches 1..n arrive in order. 'I' moves the next arriving coach into the siding (a stack);
// 'O' moves the coach at the open end of the siding out to the departure line.
// p is the order the coaches must leave in. Returns the moves, or "NO" if it is impossible.
string sidingMoves(int n, const vector<int>& p) {
    vector<int> st;  // coaches in the siding; st.back() is at the open end
    string moves;
    int j = 0;  // p[j] is the next coach that must leave
    for (int i = 1; i <= n; i++) {
        st.push_back(i);
        moves += 'I';  // viz: push
        while (!st.empty() && st.back() == p[j]) {
            st.pop_back();
            moves += 'O';
            j++;  // viz: pop
        }
    }
    if (!st.empty()) return "NO";  // viz: stuck
    return moves;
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
        vector<int> p(n);
        for (auto& x : p) cin >> x;
        out += sidingMoves(n, p);
        out += '\n';
    }
    cout << out;
    return 0;
}
