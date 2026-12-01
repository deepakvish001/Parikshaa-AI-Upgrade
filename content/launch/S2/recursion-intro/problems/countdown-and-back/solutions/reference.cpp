#include <bits/stdc++.h>
using namespace std;

vector<int> out;  // the step numbers called, in order

void downAndBack(int n) {
    // Base case: no steps left, so turn around.
    if (n == 0) {
        return;  // viz: base
    }
    out.push_back(n);  // viz: down
    // Leap of faith: downAndBack(n - 1) does the whole trip below step n.
    downAndBack(n - 1);
    out.push_back(n);  // viz: up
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
