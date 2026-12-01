#include <bits/stdc++.h>
using namespace std;

// Tempting: "1 bad place can be fixed by 1 removal". It counts the places with a[i] >= a[i + 1]:
// 0 gives YES 1, 1 gives YES with the later reading of that place, 2 or more give NO. But 1 bad
// place is not always fixable: in 5 6 1 2 neither removal around the drop helps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int badCount = 0, first = -1;
    for (int i = 0; i + 1 < n; i++) {
        if (a[i] >= a[i + 1]) {
            badCount++;
            if (first == -1) first = i;
        }
    }
    if (badCount == 0) cout << "YES 1\n";
    else if (badCount == 1) cout << "YES " << first + 2 << '\n';
    else cout << "NO\n";
    return 0;
}
