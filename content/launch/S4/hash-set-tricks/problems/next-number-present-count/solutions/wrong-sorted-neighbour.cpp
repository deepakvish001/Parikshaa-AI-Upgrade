#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    sort(a.begin(), a.end());
    // Mistake: after sorting, compares each room only with the very next entry. With repeats,
    // only the last copy of x sits next to x + 1, so the other copies of x are missed.
    int count = 0;
    for (int i = 0; i + 1 < n; i++)
        if (a[i + 1] == a[i] + 1) count++;
    cout << count << "\n";
    return 0;
}
