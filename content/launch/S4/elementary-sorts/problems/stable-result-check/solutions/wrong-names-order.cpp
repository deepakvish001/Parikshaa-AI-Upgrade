#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> key(n + 1);
    vector<string> name(n + 1);
    for (int r = 1; r <= n; r++) cin >> key[r] >> name[r];
    vector<int> p(n + 1);
    for (int x = 1; x <= n; x++) cin >> p[x];
    string answer = "YES";
    for (int x = 1; x < n; x++) {
        if (key[p[x]] > key[p[x + 1]]) {
            answer = "NO NOT_SORTED";
            break;
        }
    }
    if (answer == "YES") {
        for (int x = 1; x < n; x++) {
            // BUG: "stable" is checked as "names in alphabetical order", not as "input order kept"
            if (key[p[x]] == key[p[x + 1]] && name[p[x]] > name[p[x + 1]]) {
                answer = "NO NOT_STABLE";
                break;
            }
        }
    }
    cout << answer << "\n";
    return 0;
}
