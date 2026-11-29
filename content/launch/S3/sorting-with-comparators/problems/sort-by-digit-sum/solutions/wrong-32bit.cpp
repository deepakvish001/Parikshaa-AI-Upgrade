#include <bits/stdc++.h>
using namespace std;

// Bug: reads each number into a 32-bit unsigned int. Any value above 4294967295 wraps around
// (it is kept modulo 2^32), so both its digit sum and the printed value are wrong.
int digitSum(unsigned int x) {
    int s = 0;
    while (x > 0) {
        s += x % 10;
        x /= 10;
    }
    return s;
}

int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<pair<int, unsigned int>> rows(n);
    for (auto& [key, value] : rows) {
        char text[32];
        if (scanf("%31s", text) != 1) return 0;
        unsigned int v = 0;
        for (char* p = text; *p; p++) v = v * 10 + (unsigned int)(*p - '0');
        value = v;
        key = digitSum(v);
    }
    sort(rows.begin(), rows.end());
    string out;
    for (const auto& [key, value] : rows) out += to_string(value) + ' ';
    out.back() = '\n';
    fputs(out.c_str(), stdout);
    return 0;
}
