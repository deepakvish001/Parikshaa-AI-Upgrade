#include <bits/stdc++.h>
using namespace std;

vector<int> out;  // the step numbers called, in order

// Add n, n - 1, ..., 1 and then 1, 2, ..., n to out, using recursion (no loop).
// Base case: n == 0. Recursive case: add n, do the trip for n - 1, add n again.
void downAndBack(int n) {
    // TODO: your code here
    return;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    downAndBack(n);
    string line;
    for (size_t k = 0; k < out.size(); k++) {
        if (k > 0) line += ' ';
        line += to_string(out[k]);
    }
    cout << line << '\n';
    return 0;
}
