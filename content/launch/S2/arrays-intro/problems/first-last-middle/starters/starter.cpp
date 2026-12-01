#include <bits/stdc++.h>
using namespace std;

// Return the first mark of the list.
int firstMark(const vector<int>& a) {
    // TODO: your code here
    return 0;
}

// Return the last mark of the list.
int lastMark(const vector<int>& a) {
    // TODO: your code here
    return 0;
}

// Return the middle mark: the one in box (n - 1) / 2.
int middleMark(const vector<int>& a) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        out += to_string(firstMark(a)) + ' ' + to_string(lastMark(a)) + ' ' + to_string(middleMark(a)) + '\n';
    }
    cout << out;
    return 0;
}
