#include <bits/stdc++.h>
using namespace std;

int value(int d, int place) {
    if (place % 3 == 0) {
        int t = d * 3;
        return t / 10 + t % 10;
    }
    return d;
}

// Return {smallest digit that works, how many digits work}, or {-1, 0}.
pair<int, int> fitDigit(const string& code) {
    int n = code.size(), hole = 0;
    long long total = 0;
    for (int place = 1; place <= n; place++) {
        char ch = code[n - place];
        if (ch == '?') hole = place;  // viz: hole
        else total += value(ch - '0', place);  // viz: add
    }
    int first = -1, ways = 0;
    for (int d = 0; d < 10; d++) {
        if ((total + value(d, hole)) % 10 == 0) {
            if (ways == 0) first = d;
            ways++;
            break;
        }
    }
    return {first, ways};
}

int main() {
    string code;
    cin >> code;
    auto [first, ways] = fitDigit(code);
    cout << first << ' ' << ways << '\n';
    return 0;
}
