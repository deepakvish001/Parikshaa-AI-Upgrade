#include <bits/stdc++.h>
using namespace std;

// Return the number on token k as a string.
string kthToken(const string& keys, long long k) {
    long long d = keys.size();
    int shift = keys[0] == '0' ? 0 : 1;
    string out;
    while (k > 0) {
        k -= shift;
        out += keys[k % d];  // viz: digit
        k /= d;
    }
    reverse(out.begin(), out.end());
    return out;
}

int main() {
    string keys;
    long long k;
    cin >> keys >> k;
    cout << kthToken(keys, k) << '\n';
    return 0;
}
