#include <bits/stdc++.h>
using namespace std;

// Wrong: a has no &, so it is a copy. The count that comes back is right,
// but the zeros are written into the copy and main prints the old balances.
int resetNegatives(vector<int> a) {
    int count = 0;
    int n = a.size();
    for (int i = 0; i < n; i++) {
        if (a[i] < 0) {
            a[i] = 0;
            count++;
        }
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int count = resetNegatives(a);
    string out = to_string(count);
    out += '\n';
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
