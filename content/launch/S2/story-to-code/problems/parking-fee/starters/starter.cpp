#include <bits/stdc++.h>
using namespace std;

// enter[i] and leave[i] are "HH:MM" strings for car i.
// Return the fee of every car, in the same order.
vector<int> parkingFees(const vector<string>& enter, const vector<string>& leave) {
    int n = enter.size();
    vector<int> fees(n);
    // TODO: your code here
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
