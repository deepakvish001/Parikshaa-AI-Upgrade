#include <bits/stdc++.h>
using namespace std;

const int MINUTES = 1440;  // minutes 0..1439 in one day

// "HH:MM" -> minutes after midnight. "10:30" is 10 * 60 + 30 = 630, not 1030.
int toMinutes(const string &text) {
    return stoi(text.substr(0, 2)) * 60 + stoi(text.substr(3, 2));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // diff[x]: how the number of trains at the station changes at minute x.
    vector<int> diff(MINUTES + 1, 0);
    for (int k = 0; k < n; k++) {
        string arr, dep;
        cin >> arr >> dep;
        int a = toMinutes(arr), d = toMinutes(dep);
        diff[a] += 1;  // busy from minute a ...
        diff[d] -= 1;  // viz: mark
    }
    int cur = 0, best = 0;
    for (int m = 0; m < MINUTES; m++) {
        if (diff[m] != 0) {
            cur += diff[m];
            best = max(best, cur);  // viz: change
        }
    }
    cout << best << '\n';
    return 0;
}
