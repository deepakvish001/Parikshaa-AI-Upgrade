#include <bits/stdc++.h>
using namespace std;

vector<int> out;

// Wrong: says n BEFORE the recursive call, so it runs on the way down
// and the numbers come out as n, n - 1, ..., 1.
void countUp(int n) {
    if (n == 0) return;
    out.push_back(n);
    countUp(n - 1);
}

int main() {
    int n;
    cin >> n;
    countUp(n);
    for (size_t k = 0; k < out.size(); k++) {
        if (k > 0) cout << ' ';
        cout << out[k];
    }
    cout << '\n';
    return 0;
}
