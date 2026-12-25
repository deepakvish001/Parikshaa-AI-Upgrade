#include <bits/stdc++.h>
using namespace std;

// money[i] belongs to shop i+1. Return n counts.
vector<int> stopsFromEach(int n, const vector<long long>& money) {
    vector<long long> total(2 * n + 1, 0);
    for (int i = 0; i < 2 * n; i++) total[i + 1] = total[i] + money[i % n];
    vector<int> answer(n, n), st;
    for (int i = 2 * n; i >= 0; i--) {
        while (!st.empty() && total[st.back()] >= total[i]) st.pop_back();
        if (i < n && !st.empty()) {
            answer[i] = min(n, st.back() - i - 1);  // viz: start
        }
        st.push_back(i);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> money(n);
    for (auto& x : money) cin >> x;
    for (int x : stopsFromEach(n, money)) cout << x << ' ';
    cout << '\n';
    return 0;
}
