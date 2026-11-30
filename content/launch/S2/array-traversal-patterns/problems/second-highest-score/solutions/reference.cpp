#include <bits/stdc++.h>
using namespace std;

// One walk, two variables: first = the largest so far,
// second = the largest value STRICTLY smaller than first.
// Returns LLONG_MIN when there is no second highest score.
long long secondHighest(const vector<long long>& a) {
    long long first = LLONG_MIN;
    long long second = LLONG_MIN;
    for (int i = 0; i < (int)a.size(); i++) {
        long long x = a[i];  // viz: look
        if (x > first) {
            second = first;
            first = x;  // viz: new-first
        } else if (x < first && x > second) {
            second = x;  // viz: new-second
        }
    }
    if (second == LLONG_MIN) {
        return LLONG_MIN;  // viz: none
    }
    return second;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        long long answer = secondHighest(a);
        if (answer == LLONG_MIN) out += "NONE";
        else out += to_string(answer);
        out += '\n';
    }
    cout << out;
    return 0;
}
