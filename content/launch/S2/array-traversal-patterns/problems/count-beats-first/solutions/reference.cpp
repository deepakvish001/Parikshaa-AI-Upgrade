#include <bits/stdc++.h>
using namespace std;

// Compare every score after box 0 with the first score. Only a strictly bigger score counts.
int countBeatsFirst(const vector<int>& a) {
    int n = a.size();
    int first = a[0];
    int count = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > first) {  // viz: look
            count++;  // viz: beat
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
