#include <bits/stdc++.h>
using namespace std;

long long bestSpell(int n, const vector<int>& value) {
    const long long NONE = -1000000000000LL;
    long long rest = 0, one = NONE, two = NONE;
    for (int i = 0; i < n; i++) {
        long long newRest = max({rest, one, two});
        long long newOne = rest + value[i];
        long long newTwo = max(one, two) + value[i];
        rest = newRest, one = newOne, two = newTwo;  // viz: over
    }
    return max({rest, one, two});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> value(n);
    for (int& v : value) cin >> v;
    cout << bestSpell(n, value) << '\n';
    return 0;
}
