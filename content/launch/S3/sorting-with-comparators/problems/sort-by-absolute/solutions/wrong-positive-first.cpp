#include <bits/stdc++.h>
using namespace std;

// Bug: for equal sizes it puts the BIGGER value first, so 5 comes before -5.
int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<long long> v(n);
    for (auto& x : v) if (scanf("%lld", &x) != 1) return 0;
    sort(v.begin(), v.end(), [](long long a, long long b) {
        if (llabs(a) != llabs(b)) return llabs(a) < llabs(b);
        return a > b;
    });
    string out;
    for (long long x : v) out += to_string(x) + ' ';
    out.back() = '\n';
    fputs(out.c_str(), stdout);
    return 0;
}
