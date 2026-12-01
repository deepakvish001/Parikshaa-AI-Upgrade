#include <bits/stdc++.h>
using namespace std;

vector<int> cartsLeft(const vector<int>& carts) {
    // st holds the carts that are safe so far, in road order (west to east).
    vector<int> st;
    for (int v : carts) {
        bool alive = true;
        // Only a west-moving cart (v < 0) can meet carts already on the stack,
        // and only those that move east (top > 0).
        while (alive && v < 0 && !st.empty() && st.back() > 0) {
            int top = st.back();
            if (top < -v) {
                st.pop_back();  // viz: east-out
            } else if (top == -v) {
                st.pop_back();
                alive = false;  // viz: both-out
            } else {
                alive = false;  // viz: west-out
            }
        }
        if (alive) st.push_back(v);  // viz: push
    }
    return st;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> carts(n);
    for (int& v : carts) cin >> v;
    vector<int> left = cartsLeft(carts);
    string out = to_string(left.size()) + "\n";
    for (size_t i = 0; i < left.size(); i++) {
        if (i) out += ' ';
        out += to_string(left[i]);
    }
    if (!left.empty()) out += '\n';
    cout << out;
    return 0;
}
