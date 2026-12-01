#include <bits/stdc++.h>
using namespace std;

// Wrong: sends each score to the correct half but never moves scores between the halves.
// The halves stop being halves: low can hold far more than half of the scores, and its top
// is no longer the middle.
int main() {
    int n;
    cin >> n;
    priority_queue<int> low;
    priority_queue<int, vector<int>, greater<int>> high;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (low.empty() || x <= low.top()) low.push(x);
        else high.push(x);
        total += low.top();
    }
    cout << total << '\n';
    return 0;
}
