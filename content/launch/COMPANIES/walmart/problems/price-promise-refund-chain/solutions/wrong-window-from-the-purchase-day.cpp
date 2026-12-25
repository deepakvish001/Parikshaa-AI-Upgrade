#include <bits/stdc++.h>
using namespace std;

// Return the total refund for a purchase on each day.
vector<int> refunds(int k, const vector<int>& price) {
    int n = price.size();
    vector<int> last = price, result(n), st;
    deque<int> dq;
    for (int i = n - 1; i >= 0; i--) {
        while (!dq.empty() && price[dq.front()] >= price[(i + 1) % n]) dq.pop_front();
        if (i + 1 < n) dq.push_front(i + 1);
        while (!dq.empty() && dq.back() > i + k) dq.pop_back();
        if (!dq.empty()) result[i] = max(0, price[i] - price[dq.back()]);
    }
    return result;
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
