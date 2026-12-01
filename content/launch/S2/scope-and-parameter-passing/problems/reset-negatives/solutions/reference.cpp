#include <bits/stdc++.h>
using namespace std;

// a is a reference (&) to main's vector. Only a value below 0 changes; 0 is not negative.
int resetNegatives(vector<int>& a) {
    int count = 0;
    int n = a.size();
    for (int i = 0; i < n; i++) {
        if (a[i] < 0) {
            a[i] = 0;
            count++;  // viz: reset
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
