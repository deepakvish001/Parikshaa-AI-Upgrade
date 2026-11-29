#include <bits/stdc++.h>
using namespace std;

// Wrong: remembers the position of every negative reading and never stops,
// so at the end it holds the LAST negative reading, not the first.
int firstNegative(const vector<int>& a) {
    int answer = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] < 0) answer = i + 1;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        cout << firstNegative(a) << '\n';
    }
    return 0;
}
