#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Temperatures are -50..50. Box index = value + 50, so -50 goes to box 0 and 50 to box 100.
    const int OFFSET = 50;
    vector<int> cnt(101, 0);
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        cnt[x + OFFSET]++;
    }
    bool first = true;
    for (int b = 0; b <= 100; b++)
        for (int k = 0; k < cnt[b]; k++) {
            cout << (first ? "" : " ") << b - OFFSET;
            first = false;
        }
    cout << '\n';
    return 0;
}
