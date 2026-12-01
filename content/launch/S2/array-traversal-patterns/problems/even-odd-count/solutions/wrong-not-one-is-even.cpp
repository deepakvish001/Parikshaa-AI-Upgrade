#include <bits/stdc++.h>
using namespace std;

// Wrong: writes "even" as "not (x % 2 == 1)" and gets odd as n minus even.
// In C++, -7 % 2 is -1, so every negative odd number is counted as even.
int countEven(const vector<int>& a) {
    int even = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (!(a[i] % 2 == 1)) even++;
    }
    return even;
}

int countOdd(const vector<int>& a) {
    return (int)a.size() - countEven(a);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << countEven(a) << ' ' << countOdd(a) << '\n';
    return 0;
}
