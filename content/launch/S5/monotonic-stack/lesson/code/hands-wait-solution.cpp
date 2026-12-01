#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> price(n);
    for (int& x : price) cin >> x;

    // wait[i] = (first day j > i with price[j] > price[i]) - i, or 0 if there is no such day.
    vector<int> wait(n, 0);
    vector<int> st;  // indices; their prices never go up from bottom to top
    for (int i = 0; i < n; i++) {
        while (!st.empty() && price[st.back()] < price[i]) {  // strictly higher ends the wait
            wait[st.back()] = i - st.back();
            st.pop_back();
        }
        st.push_back(i);
    }

    long long total = 0;  // up to about n * n / 2 = 5 * 10^9: too big for int
    for (int w : wait) total += w;
    int never = st.size();  // the days still waiting never see a higher price
    cout << total << "\n" << never << "\n";
}
