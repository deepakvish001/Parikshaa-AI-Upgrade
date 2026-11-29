#include <bits/stdc++.h>
using namespace std;

// Return how many scores after the first one are strictly bigger than the first score.
int countBeatsFirst(const vector<int>& a) {
    // TODO: your code here
    return 0;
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
