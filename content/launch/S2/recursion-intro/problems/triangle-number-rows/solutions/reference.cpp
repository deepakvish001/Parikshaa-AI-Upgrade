#include <bits/stdc++.h>
using namespace std;

vector<long long> out;  // T(1), T(2), ... in the order they are found

long long triangle(int k) {
    // Base case: a stack with 0 rows has 0 laddoos. It is not printed.
    if (k == 0) return 0;  // viz: base
    // Leap of faith: triangle(k - 1) returns T(k - 1) and has already printed T(1) .. T(k - 1).
    long long before = triangle(k - 1);
    long long t = before + k;
    out.push_back(t);  // viz: row
    return t;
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
