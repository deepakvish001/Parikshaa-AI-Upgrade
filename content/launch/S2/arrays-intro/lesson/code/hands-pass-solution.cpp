#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> marks(n);
    for (int i = 0; i < n; i++) cin >> marks[i];
    int passed = 0;
    for (int i = 0; i < n; i++)
        if (marks[i] >= 40) passed++;
    cout << passed << '\n';
    return 0;
}
