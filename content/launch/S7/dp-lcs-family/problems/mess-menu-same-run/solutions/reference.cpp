#include <bits/stdc++.h>
using namespace std;

pair<int, int> sameRun(const string& a, const string& b) {
    int best = 0, start = 0;
    vector<int> prev(b.size() + 1, 0), cur(b.size() + 1, 0);
    for (int i = 1; i <= (int)a.size(); i++) {
        for (int j = 1; j <= (int)b.size(); j++) {
            cur[j] = 0;
            if (a[i - 1] == b[j - 1]) {
                cur[j] = prev[j - 1] + 1;  // viz: match
                if (cur[j] > best) {
                    best = cur[j];
                    start = i - cur[j] + 1;
                }
            }
        }
        prev = cur;
    }
    return {best, start};
}

int main() {
    string a, b;
    cin >> a >> b;
    auto [len, start] = sameRun(a, b);
    cout << len << ' ' << start << '\n';
    return 0;
}
