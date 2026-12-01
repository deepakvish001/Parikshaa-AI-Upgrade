#include <bits/stdc++.h>
using namespace std;

// Wrong: uses >= instead of >, so a day exactly as warm as the day before is also
// counted as a rising day.
int countRisingDays(const vector<int>& a) {
    int n = a.size();
    int count = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] >= a[i - 1]) {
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
    cout << countRisingDays(a) << '\n';
    return 0;
}
