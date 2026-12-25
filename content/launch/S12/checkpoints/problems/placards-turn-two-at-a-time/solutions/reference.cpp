#include <bits/stdc++.h>
using namespace std;

long long minSteps(int n, const string& now, const string& want) {
    long long balance = 0;
    long long steps = 0;
    for (int i = 0; i < n; i++) {
        int have = (now[i] == 'G') ^ (i & 1);
        int need = (want[i] == 'G') ^ (i & 1);
        balance += have - need;
        steps += llabs(balance);  // viz: seat
    }
    return balance == 0 ? steps : -1;
}

int main() {
    int n;
    string now, want;
    cin >> n >> now >> want;
    cout << minSteps(n, now, want) << '\n';
    return 0;
}
