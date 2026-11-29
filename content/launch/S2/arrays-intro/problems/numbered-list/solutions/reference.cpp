#include <bits/stdc++.h>
using namespace std;

// Box i holds item number i + 1: people count from 1, boxes from 0.
void printNumbered(const vector<int>& a) {
    int n = a.size();
    string out;
    for (int i = 0; i < n; i++) {
        out += to_string(i + 1) + ": " + to_string(a[i]) + '\n';  // viz: line
    }
    cout << out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    printNumbered(a);
    return 0;
}
