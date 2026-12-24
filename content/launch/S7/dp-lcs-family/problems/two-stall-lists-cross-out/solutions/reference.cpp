#include <bits/stdc++.h>
using namespace std;

int crossOuts(const string& a, const string& b) {
    vector<int> prev(b.size() + 1, 0), cur(b.size() + 1, 0);
    for (size_t i = 1; i <= a.size(); i++) {
        for (size_t j = 1; j <= b.size(); j++) {
            if (a[i - 1] == b[j - 1]) cur[j] = prev[j - 1] + 1;
            else cur[j] = prev[j] > cur[j - 1] ? prev[j] : cur[j - 1];  // viz: cell
        }
        prev = cur;
    }
    return (int)(a.size() + b.size()) - 2 * prev[b.size()];
}

int main() {
    string a, b;
    cin >> a >> b;
    cout << crossOuts(a, b) << '\n';
    return 0;
}
