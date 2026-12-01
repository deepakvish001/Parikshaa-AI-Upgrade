#include <bits/stdc++.h>
using namespace std;

// 2^k for k up to 62 fits in long long (2^62 < 2^63 - 1).
long long peopleOnDay(int k) {
    long long count = 1;          // viz: start
    for (int day = 0; day < k; day++) {
        count = count * 2;        // viz: double
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        int k;
        cin >> k;
        out += to_string(peopleOnDay(k));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
