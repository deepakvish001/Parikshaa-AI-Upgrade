#include <bits/stdc++.h>
using namespace std;

// Bug (speed): keeps every score in a vector and sorts the whole vector after each new score.
// Score i costs about i log i, so 10^5 scores cost far more than 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> seen;
    string out;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        seen.push_back(x);
        sort(seen.begin(), seen.end(), greater<int>());
        out += ((int)seen.size() < k ? string("-1") : to_string(seen[k - 1])) + '\n';
    }
    cout << out;
    return 0;
}
