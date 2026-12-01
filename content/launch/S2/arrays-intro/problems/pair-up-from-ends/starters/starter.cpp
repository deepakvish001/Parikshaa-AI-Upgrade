#include <bits/stdc++.h>
using namespace std;

// Print the first with the last, the second with the second-last, and so on, one pair per line.
// If the number of students is odd, print the middle one alone on the last line.
void printPairs(const vector<int>& a) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    printPairs(a);
    return 0;
}
