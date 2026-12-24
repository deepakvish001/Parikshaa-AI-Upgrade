#include <bits/stdc++.h>
using namespace std;

int menuPlans(int n) {
    vector<long long> rice(n + 1, 0), other(n + 1, 0);
    rice[1] = 1;
    other[1] = 2;
    for (int day = 2; day <= n; day++) {
        rice[day] = other[day - 1];
        other[day] = 2 * (rice[day - 1] + other[day - 1]) % 1000000007;  // viz: day
    }
    return (rice[n] + other[n]) % 1000000007;
}

int main() {
    int n;
    cin >> n;
    cout << menuPlans(n) << '\n';
    return 0;
}
