#include <bits/stdc++.h>
using namespace std;

// Double a until it reaches b. While a < b <= 10^18, the doubled value 2a < 2 * 10^18
// still fits in long long (max about 9.2 * 10^18). At most 60 doublings per question.
int yearsNeeded(long long a, long long b) {
    int k = 0;                    // viz: start
    while (a < b) {
        a = a * 2;
        k = k + 1;                // viz: grow
    }
    return k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        long long a, b;
        cin >> a >> b;
        out += to_string(yearsNeeded(a, b));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
