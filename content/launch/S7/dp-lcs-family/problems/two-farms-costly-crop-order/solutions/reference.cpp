#include <bits/stdc++.h>
using namespace std;

int bestShared(const vector<int>& price, const string& a, const string& b) {
    vector<int> prev(b.size() + 1, 0), cur(b.size() + 1, 0);
    for (int i = 1; i <= (int)a.size(); i++) {
        int value = price[a[i - 1] - 'a'];
        for (int j = 1; j <= (int)b.size(); j++) {
            int top = prev[j] > cur[j - 1] ? prev[j] : cur[j - 1];
            if (a[i - 1] == b[j - 1] && prev[j - 1] + value > top) top = prev[j - 1] + value;
            cur[j] = top;  // viz: cell
        }
        prev = cur;
    }
    return prev[b.size()];
}

int main() {
    vector<int> price(26);
    for (int& p : price) cin >> p;
    string a, b;
    cin >> a >> b;
    cout << bestShared(price, a, b) << '\n';
    return 0;
}
