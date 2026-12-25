#include <bits/stdc++.h>
using namespace std;

string digitsOf(unsigned __int128 v) {
    string out;
    do {
        out.push_back(char('0' + (int)(v % 10)));
        v /= 10;
    } while (v > 0);
    reverse(out.begin(), out.end());
    return out;
}

// Return {p, q} of the variance in lowest terms, as decimal strings.
pair<string, string> wearSpread(long long nn, long long mm, long long aa, long long bb) {
    // TODO: your code here
    return {"0", "1"};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
