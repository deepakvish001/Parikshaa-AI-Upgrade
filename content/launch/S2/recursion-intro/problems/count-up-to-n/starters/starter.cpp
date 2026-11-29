#include <bits/stdc++.h>
using namespace std;

vector<int> out;  // the numbers called out, in order

// Add 1, 2, ..., n to out, in this order, using recursion (no loop).
// Base case: n == 0. Recursive case: count up to n - 1 first, then add n.
void countUp(int n) {
    // TODO: your code here
    return;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    countUp(n);
    string line;
    for (size_t k = 0; k < out.size(); k++) {
        if (k > 0) line += ' ';
        line += to_string(out[k]);
    }
    cout << line << '\n';
    return 0;
}
