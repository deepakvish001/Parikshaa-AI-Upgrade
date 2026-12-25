#include <bits/stdc++.h>
using namespace std;

long long countStretches(const string &s, int x, int y, int z) {
    long long buys = 0, sells = 0, refunds = 0;
    map<pair<long long, long long>, long long> seen;
    seen[{0, 0}] = 1;
    long long total = 0;
    for (char ch : s) {
        if (ch == 'B') buys++;
        else if (ch == 'S') sells++;
        else refunds++;
        pair<long long, long long> key(y * buys - x * sells, z * sells - y * refunds);
        long long before = seen[key];
        total += before; // viz: step
        seen[key] = before + 1;
    }
    return total;
}

int main() {
    int x, y, z;
    string s;
    cin >> x >> y >> z >> s;
    cout << countStretches(s, x, y, z) << "\n";
}
