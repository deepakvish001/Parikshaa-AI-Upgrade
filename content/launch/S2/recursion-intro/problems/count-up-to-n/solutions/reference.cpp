#include <bits/stdc++.h>
using namespace std;

vector<int> out;  // the numbers called out, in order

void countUp(int n) {
    // Base case: counting up to 0 says nothing.
    if (n == 0) {
        return;  // viz: base
    }
    // Leap of faith: countUp(n - 1) says 1 .. n - 1. We say n after it, on the way back up.
    countUp(n - 1);
    out.push_back(n);  // viz: say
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
