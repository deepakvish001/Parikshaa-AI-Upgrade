#include <bits/stdc++.h>
using namespace std;

// Bug: reads "smallest" as "smallest number" and so refuses to move a 0 to the front,
// as if a leading zero were not allowed. The statement says the code may start with 0.
// On 301 it makes 103 instead of 031; on 100 it keeps 100 instead of 001.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        string goal = s;
        sort(goal.begin(), goal.end());
        if (goal[0] == '0' && s[0] != '0') {
            // the smallest "number": the smallest non-zero digit first
            size_t k = goal.find_first_not_of('0');
            if (k != string::npos) {
                char d = goal[k];
                goal.erase(k, 1);
                goal.insert(goal.begin(), d);
            }
        }
        int i = 0;
        while (i < n && s[i] == goal[i]) i++;
        if (i < n) {
            int j = n - 1;
            while (j > i && s[j] != goal[i]) j--;
            swap(s[i], s[j]);
        }
        out += s + "\n";
    }
    cout << out;
    return 0;
}
