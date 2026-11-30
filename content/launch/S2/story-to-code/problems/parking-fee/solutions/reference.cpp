#include <bits/stdc++.h>
using namespace std;

// "HH:MM" -> minutes after midnight: 09:50 is 9 * 60 + 50 = 590.
int minutesOf(const string& t) {
    int h = (t[0] - '0') * 10 + (t[1] - '0');
    int m = (t[3] - '0') * 10 + (t[4] - '0');
    return h * 60 + m;
}

// 20 covers the first hour, even a stay of 0 minutes.
int feeFor(int stay) {
    if (stay <= 60) return 20;
    int extra = stay - 60;
    int halves = (extra + 29) / 30;  // every started half hour counts
    return 20 + 10 * halves;
}

vector<int> parkingFees(const vector<string>& enter, const vector<string>& leave) {
    int n = enter.size();
    vector<int> fees(n);
    for (int i = 0; i < n; i++) {
        int stay = minutesOf(leave[i]) - minutesOf(enter[i]);
        fees[i] = feeFor(stay);  // viz: fee
    }
    return fees;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> enter(n), leave(n);
    for (int i = 0; i < n; i++) cin >> enter[i];
    for (int i = 0; i < n; i++) cin >> leave[i];
    vector<int> fees = parkingFees(enter, leave);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(fees[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
