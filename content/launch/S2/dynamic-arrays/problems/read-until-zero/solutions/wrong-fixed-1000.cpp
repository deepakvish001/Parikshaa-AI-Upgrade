#include <bits/stdc++.h>
using namespace std;

// Wrong: stores the numbers in a fixed array of 1000 boxes. With more than 1000 numbers
// it writes past the end of the array: undefined behaviour (often a crash).
vector<long long> readUntilZero() {
    long long a[1000];
    int k = 0;
    long long x;
    while (cin >> x && x != 0) {
        a[k] = x;
        k++;
    }
    return vector<long long>(a, a + k);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<long long> v = readUntilZero();
    cout << v.size() << '\n';
    for (int i = (int)v.size() - 1; i >= 0; i--) {
        cout << v[i];
        if (i > 0) cout << ' ';
    }
    cout << '\n';
    return 0;
}
