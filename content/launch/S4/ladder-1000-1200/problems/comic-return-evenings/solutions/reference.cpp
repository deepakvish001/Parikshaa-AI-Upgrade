#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> p(n + 1);
        for (int i = 1; i <= n; i++) cin >> p[i];  // p[i]: who gets the comic from student i
        vector<int> ans(n + 1, 0);                  // 0 = not seen yet; it doubles as the "visited" mark
        for (int i = 1; i <= n; i++) {
            if (ans[i] == 0) {
                int length = 0;  // viz: start
                int j = i;
                while (true) {
                    j = p[j];
                    length++;  // viz: walk
                    if (j == i) break;
                }
                // every student on this loop gets the same answer
                j = i;
                while (ans[j] == 0) {
                    ans[j] = length;
                    j = p[j];
                }
            }
        }
        for (int i = 1; i <= n; i++) {
            out += to_string(ans[i]);
            out += (i == n ? '\n' : ' ');
        }
    }
    cout << out;
    return 0;
}
