#include <bits/stdc++.h>
using namespace std;

long long countTriangles(vector<int> a) {
    sort(a.begin(), a.end());
    long long total = 0;
    for (int k = (int)a.size() - 1; k >= 2; k--) {
        int i = 0, j = k - 1;
        while (i < j) {
            if (a[i] + a[j] >= a[k]) {
                total += j - i;  // viz: add
                j--;
            } else {
                i++;  // viz: up
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countTriangles(a) << '\n';
    return 0;
}
