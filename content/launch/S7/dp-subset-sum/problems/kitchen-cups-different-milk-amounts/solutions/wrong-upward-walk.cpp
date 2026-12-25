#include <bits/stdc++.h>
using namespace std;

// Return the number of different non-zero totals.
int countAmounts(int n, const vector<int>& c) {
    int total = accumulate(c.begin(), c.end(), 0);
    vector<char> can(total + 1, 0);
    can[0] = 1;
    int top = 0;
    for (int x : c) {
        for (int s = 0; s + x <= total; s++) {
            if (can[s]) can[s + x] = 1;
        }
        top += x;  // viz: cup
    }
    int found = 0;
    for (int s = 1; s <= total; s++) found += can[s];
    return found;
}

int main() {
    int n;
    cin >> n;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << countAmounts(n, c) << '\n';
    return 0;
}
