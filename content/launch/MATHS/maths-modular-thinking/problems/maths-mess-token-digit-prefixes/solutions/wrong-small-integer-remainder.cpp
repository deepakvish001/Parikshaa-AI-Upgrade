#include <bits/stdc++.h>
using namespace std;

// Return {lucky moments, counter number}.
pair<long long, long long> tokenCounter(const string& token, long long k) {
    int rest = 0; long long lucky = 0;
    for (char ch : token) {
        rest = (int)(rest * 10 + (ch - '0')) % (int)k;  // viz: digit
        if (rest == 0) lucky++;
    }
    return {lucky, rest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long k;
    string token;
    cin >> k >> token;
    auto [lucky, counter] = tokenCounter(token, k);
    cout << lucky << ' ' << counter << '\n';
    return 0;
}
