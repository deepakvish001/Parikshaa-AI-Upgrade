#include <bits/stdc++.h>
using namespace std;

// Return a new array with the tokens of a, from the back of the queue to the front.
vector<int> reverseQueue(const vector<int>& a) {
    int n = a.size();
    vector<int> r(n);
    // TODO: your code here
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
