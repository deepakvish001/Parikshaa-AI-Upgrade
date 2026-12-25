#include <bits/stdc++.h>
using namespace std;

long long bestEarnings(const vector<long long>& pay) {
    const long long low = -(1LL << 60);
    long long freeDay = 0, first = low, second = low, tired = low;
    for (long long money : pay) {
        long long f = max(freeDay, max(first, tired));  // viz: day
        long long a = freeDay + money, b = first + money;
        tired = second;
        freeDay = f;
        first = a;
        second = b;
    }
    return max(max(freeDay, first), max(second, tired));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> pay(n);
    for (auto& v : pay) cin >> v;
    cout << bestEarnings(pay) << '\n';
    return 0;
}
