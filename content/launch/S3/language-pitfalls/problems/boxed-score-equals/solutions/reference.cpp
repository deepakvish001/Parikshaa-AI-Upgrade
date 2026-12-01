#include <bits/stdc++.h>
using namespace std;

// std::string == compares the characters, and int == compares the values, so the plain
// == is right here. (With char arrays, == would compare 2 addresses; see the editorial.)
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> nameA(n), nameB(n);
    vector<int> ptsA(n), ptsB(n);
    for (int i = 0; i < n; i++) cin >> nameA[i] >> ptsA[i];
    for (int i = 0; i < n; i++) cin >> nameB[i] >> ptsB[i];
    int sameName = 0, samePoints = 0, sameBoth = 0;
    for (int i = 0; i < n; i++) {
        bool nameEq = nameA[i] == nameB[i];
        bool ptsEq = ptsA[i] == ptsB[i];
        sameName += nameEq;
        samePoints += ptsEq;
        sameBoth += nameEq && ptsEq;                                           // viz: rank
    }
    cout << sameName << ' ' << samePoints << ' ' << sameBoth << '\n';          // viz: result
    return 0;
}
