#include <bits/stdc++.h>
using namespace std;

// First index of x in a, or -1 if x is not there.
int findFirst(const vector<int>& a, int x) {
    for (int i = 0; i < (int)a.size(); i++)
        if (a[i] == x) return i;   // stop at the first match
    return -1;                     // only after checking every box
}

int main() {
    vector<int> rolls = {12, 7, 33, 7, 21};
    cout << findFirst(rolls, 7) << '\n';
    cout << findFirst(rolls, 21) << '\n';
    cout << findFirst(rolls, 40) << '\n';
    return 0;
}
