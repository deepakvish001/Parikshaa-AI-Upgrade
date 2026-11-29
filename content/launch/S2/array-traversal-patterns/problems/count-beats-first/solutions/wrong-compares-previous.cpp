#include <bits/stdc++.h>
using namespace std;

// Wrong: compares each score with the score just before it, a[i - 1], instead of with a[0].
// That counts the rises from one player to the next, not the players who beat the first one.
int countBeatsFirst(const vector<int>& a) {
    int n = a.size();
    int count = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > a[i - 1]) {
            count++;
        }
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << countBeatsFirst(a) << '\n';
    return 0;
}
