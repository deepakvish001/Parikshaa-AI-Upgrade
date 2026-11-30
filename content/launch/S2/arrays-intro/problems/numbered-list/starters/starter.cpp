#include <bits/stdc++.h>
using namespace std;

// Print one line per item: its number (starting at 1), a colon, a space, and its price.
void printNumbered(const vector<int>& a) {
    // TODO: your code here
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
