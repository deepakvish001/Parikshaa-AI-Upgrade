#include <bits/stdc++.h>
using namespace std;

// Return the total refund for a purchase on each day.
vector<int> refunds(int k, const vector<int>& price) {
    int n = price.size();
    vector<int> last = price, result(n), st;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && price[st.back()] >= price[i]) {
            st.pop_back();  // viz: pop
        }
        if (!st.empty() && st.back() - i <= k) {
            last[i] = last[st.back()];  // viz: take
        }
        result[i] = price[i] - last[i];
        st.push_back(i);  // viz: push
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> price(n);
    for (int& x : price) cin >> x;
    for (int x : refunds(k, price)) cout << x << ' ';
    cout << '\n';
    return 0;
}
