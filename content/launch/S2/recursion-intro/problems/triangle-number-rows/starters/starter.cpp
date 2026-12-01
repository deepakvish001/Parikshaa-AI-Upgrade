#include <bits/stdc++.h>
using namespace std;

vector<long long> out;  // push T(1), T(2), ..., T(n) here, in this order

// Return T(k) = T(k - 1) + k, and push T(k) to out on the way back up.
long long triangle(int k) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    triangle(n);
    string line;
    for (size_t i = 0; i < out.size(); i++) {
        if (i > 0) line += ' ';
        line += to_string(out[i]);
    }
    cout << line << '\n';
    return 0;
}
