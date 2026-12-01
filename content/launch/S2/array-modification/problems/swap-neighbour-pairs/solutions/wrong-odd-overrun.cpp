#include <bits/stdc++.h>
using namespace std;

// Wrong: the loop test is i < n, not i + 1 < n. With an odd n the last step has i = n - 1 and
// touches a[n], a box outside the vector (undefined behaviour): the last value is lost.
void swapNeighbourPairs(vector<int>& a) {
    int n = a.size();
    for (int i = 0; i < n; i += 2) {
        int tmp = a[i];
        a[i] = a[i + 1];
        a[i + 1] = tmp;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    swapNeighbourPairs(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
