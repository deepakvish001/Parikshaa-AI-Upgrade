#include <bits/stdc++.h>
using namespace std;

int main() {
    long long m, s, p, c;
    cin >> m >> s >> p >> c;
    long long tickets = s * p;  // viz: one
    long long each = tickets - c;  // viz: cost
    long long total = each * m;  // viz: all
    cout << total << '\n';  // viz: show
    return 0;
}
