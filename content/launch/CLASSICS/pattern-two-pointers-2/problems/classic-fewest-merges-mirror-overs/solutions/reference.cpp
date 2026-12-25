#include <bits/stdc++.h>
using namespace std;

// Return the fewest merges of neighbours that make runs a palindrome.
int fewestMerges(const vector<int>& runs) {
    int i = 0, j = (int)runs.size() - 1;
    long long left = runs[i], right = runs[j];
    int merges = 0;
    while (i < j) {
        if (left == right) {  // viz: ends
            i++;
            j--;
            left = runs[i];
            right = runs[j];
        } else if (left < right) {
            left += runs[++i];
            merges++;
        } else {
            right += runs[--j];
            merges++;
        }
    }
    return merges;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> runs(n);
    for (int& x : runs) cin >> x;
    cout << fewestMerges(runs) << '\n';
    return 0;
}
