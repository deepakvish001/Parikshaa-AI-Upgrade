#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> key(n + 1);  // key[r] = key of record r (1-based); the names do not matter for the check
    string name;
    for (int r = 1; r <= n; r++) cin >> key[r] >> name;
    vector<int> p(n + 1);  // the claimed order, record numbers, p[1..n]
    for (int x = 1; x <= n; x++) cin >> p[x];
    string answer = "YES";
    // Check 1, sorted: every neighbour pair must have key[p[x]] <= key[p[x + 1]]. NOT_SORTED wins, so it goes first.
    for (int x = 1; x < n; x++) {
        if (key[p[x]] > key[p[x + 1]]) {  // viz: pair
            answer = "NO NOT_SORTED";
            break;
        }
    }
    // Check 2, stable: equal keys are now next to each other, so only neighbours with equal keys
    // need their record numbers in increasing (input) order.
    if (answer == "YES") {
        for (int x = 1; x < n; x++) {
            if (key[p[x]] == key[p[x + 1]]) {
                if (p[x] > p[x + 1]) {  // viz: tie
                    answer = "NO NOT_STABLE";  // viz: unstable
                    break;
                }
            }
        }
    }
    cout << answer << "\n";  // viz: verdict
    return 0;
}
