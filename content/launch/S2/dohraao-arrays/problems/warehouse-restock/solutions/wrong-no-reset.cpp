#include <bits/stdc++.h>
using namespace std;

// Wrong: the global totals and the "seen" marks are never cleared between tests, so a test also
// counts the quantities (and the ids) of every test before it.
int total[1001];
bool seen[1001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long r;
        cin >> n >> r;
        for (int k = 0; k < n; k++) {
            int id, q;
            cin >> id >> q;
            total[id] += q;
            seen[id] = true;
        }
        string line;
        for (int id = 1; id <= 1000; id++) {
            if (seen[id] && total[id] < r) {
                if (!line.empty()) line += ' ';
                line += to_string(id);
            }
        }
        if (line.empty()) line = "OK";
        cout << line << '\n';
    }
    return 0;
}
