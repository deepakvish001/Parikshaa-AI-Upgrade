#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> cnt(1001, 0);     // values are 1..1000
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        cnt[x]++;
    }
    int once = 0;
    for (int v = 1; v <= 1000; v++)
        if (cnt[v] == 1) once++;
    cout << once << '\n';
    return 0;
}
