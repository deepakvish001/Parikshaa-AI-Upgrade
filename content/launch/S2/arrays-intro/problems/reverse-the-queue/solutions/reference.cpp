#include <bits/stdc++.h>
using namespace std;

// A new array of the same size. Box j gets the j-th person counted from the back.
vector<int> reverseQueue(const vector<int>& a) {
    int n = a.size();
    vector<int> r(n);
    int j = 0;
    for (int i = n - 1; i >= 0; i--) {
        r[j] = a[i];  // viz: fill
        j++;
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> r = reverseQueue(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(r[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
