#include <bits/stdc++.h>
using namespace std;

long long minSteps(int n, const string& now, const string& want) {
    long long balance = 0;
    int steps = 0;
    for (int i = 0; i < n; i++) {
        int have = (now[i] == 'G') ^ (i & 1);
        int need = (want[i] == 'G') ^ (i & 1);
        balance += have - need;
        steps += (int)llabs(balance);
    }
    return balance == 0 ? (long long)steps : -1LL;
}

int main() {
    int n;
    string now, want;
    cin >> n >> now >> want;
    cout << minSteps(n, now, want) << '\n';
    return 0;
}
