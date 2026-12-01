#include <bits/stdc++.h>
using namespace std;

// Wrong: treats the departure minute as busy too (the -1 goes at d + 1),
// so a train leaving at 10:30 clashes with a train arriving at 10:30.
int diffArr[1442];

int main() {
    int n;
    cin >> n;
    for (int k = 0; k < n; k++) {
        string arr, dep;
        cin >> arr >> dep;
        int a = stoi(arr.substr(0, 2)) * 60 + stoi(arr.substr(3, 2));
        int d = stoi(dep.substr(0, 2)) * 60 + stoi(dep.substr(3, 2));
        diffArr[a] += 1;
        diffArr[d + 1] -= 1;
    }
    int cur = 0, best = 0;
    for (int m = 0; m <= 1440; m++) {
        cur += diffArr[m];
        if (cur > best) best = cur;
    }
    cout << best << '\n';
    return 0;
}
