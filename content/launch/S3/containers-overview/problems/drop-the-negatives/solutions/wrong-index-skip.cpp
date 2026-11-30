#include <bits/stdc++.h>
using namespace std;

// Bug: erases a[i] and still moves on to i + 1. After an erase the next number has slid into
// position i, so it is never checked: of 2 negatives in a row, the second one stays.
int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    int removed = 0;
    for (size_t i = 0; i < a.size(); i++) {
        if (a[i] < 0) {
            a.erase(a.begin() + i);
            removed++;
        }
    }
    if (a.empty()) cout << "NONE";
    for (size_t i = 0; i < a.size(); i++) cout << (i ? " " : "") << a[i];
    cout << '\n' << removed << '\n';
    return 0;
}
