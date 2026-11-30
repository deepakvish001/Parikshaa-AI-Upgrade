#include <bits/stdc++.h>
using namespace std;

// Wrong: reads "HH:MM" as the number HHMM (h * 100 + m), as if an hour had 100 minutes.
// From 11:50 to 12:20 this gives 1220 - 1150 = 70 minutes instead of 30.
int minutesOf(const string& t) {
    int h = (t[0] - '0') * 10 + (t[1] - '0');
    int m = (t[3] - '0') * 10 + (t[4] - '0');
    return h * 100 + m;
}

int feeFor(int stay) {
    if (stay <= 60) return 20;
    return 20 + 10 * ((stay - 60 + 29) / 30);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> enter(n), leave(n);
    for (int i = 0; i < n; i++) cin >> enter[i];
    for (int i = 0; i < n; i++) cin >> leave[i];
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << feeFor(minutesOf(leave[i]) - minutesOf(enter[i]));
    }
    cout << '\n';
    return 0;
}
