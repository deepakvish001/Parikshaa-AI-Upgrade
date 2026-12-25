#include <bits/stdc++.h>
using namespace std;

const long long CAP = 2000000000LL;

// Numbers with digit d here: the lower digits send up a carry c, and the front part accepts the next carry.
long long block(int p, int d, const vector<char>& ok, const vector<long long>& below) {
    long long found = 0;
    for (int c = 0; c < p; c++) {
        int y = p * d + c;
        if (y % 10 != d && ok[y / 10]) found = min(CAP, found + below[c]);
    }
    return found;
}

// Return the code as a string, or "-1".
string kthCode(int p, long long q) {
    if (p % 10 == 1) return "-1";
    vector<char> ok(p, 1);
    vector<vector<long long>> counts(1, vector<long long>(p, 0));
    counts[0][0] = 1;
    while (true) {
        const vector<long long> below = counts.back();
        long long total = 0;
        for (int d = 1; d < 10; d++) total += block(p, d, ok, below);
        if (q <= total || counts.size() > 20) break;
        q -= total;
        vector<long long> longer(p, 0);
        for (int c = 0; c < p; c++) {
            if (below[c] == 0) continue;
            for (int d = 0; d < 10; d++) {
                int y = p * d + c;
                if (y % 10 != d) longer[y / 10] = min(CAP, longer[y / 10] + below[c]);
            }
        }
        counts.push_back(longer);
    }
    string code;
    for (int at = (int)counts.size() - 1; at >= 0; at--) {
        int d = code.empty() ? 1 : 0;
        while (true) {
            long long here = block(p, d, ok, counts[at]);  // viz: digit
            if (q <= here || d == 9) break;
            q -= here;
            d++;
        }
        code += (char)('0' + d);
        vector<char> next_ok(p, 0);
        for (int c = 0; c < p; c++) {
            int y = p * d + c;
            next_ok[c] = y % 10 != d && ok[y / 10];
        }
        ok = next_ok;
    }
    return code;
}

int main() {
    int p;
    long long q;
    cin >> p >> q;
    cout << kthCode(p, q) << '\n';
    return 0;
}
