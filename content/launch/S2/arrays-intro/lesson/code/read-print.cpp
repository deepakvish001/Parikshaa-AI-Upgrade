#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> marks(n);              // n boxes, index 0 to n - 1
    for (int i = 0; i < n; i++) cin >> marks[i];
    for (int i = 0; i < n; i++) cout << marks[i] << (i + 1 < n ? ' ' : '\n');
    cout << "first " << marks[0] << ", last " << marks[n - 1] << '\n';
    return 0;
}
