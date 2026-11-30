#include <bits/stdc++.h>
using namespace std;

// Set every negative value of main's vector a to 0. a is a reference (&),
// so change its boxes directly. Return how many values you changed.
int resetNegatives(vector<int>& a) {
    // TODO: your code here
    return 0;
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
