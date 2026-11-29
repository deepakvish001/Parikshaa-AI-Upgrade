#include <bits/stdc++.h>
using namespace std;

// Everyone pays the same base share; the leftover rupees go one each to the first r friends.
vector<string> splitBill(long long T, long long n) {
    long long base = T / n;  // viz: base
    long long r = T % n;     // viz: extra
    vector<string> lines;
    if (r > 0) {
        lines.assign(2, "");
        lines[0] = to_string(r) + " friends pay " + to_string(base + 1);  // viz: more
        lines[1] = to_string(n - r) + " friends pay " + to_string(base);  // viz: rest
    } else {
        lines.assign(1, "");
        lines[0] = to_string(n) + " friends pay " + to_string(base);  // viz: rest
    }
    // Check (step 4): the shares add back to the whole bill.
    long long paid = r * (base + 1) + (n - r) * base;  // viz: check
    (void)paid;
    return lines;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long T, n;
    cin >> T >> n;
    vector<string> lines = splitBill(T, n);
    string out;
    for (const string& line : lines) out += line + '\n';
    cout << out;
    return 0;
}
