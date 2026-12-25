#include <bits/stdc++.h>
using namespace std;

// pile[i] is the roll number of the sheet at place i from the top. Return {passes, looks}.
pair<long long, long long> sheetPasses(const vector<int>& pile) {
    int n = pile.size();
    vector<int> place(n + 1, 0);
    for (int i = 0; i < n; i++) place[pile[i]] = i + 1;
    long long passes = 1;
    int step = 1, at = 0;
    for (int roll = 1; roll <= n; roll++) {
        if ((step > 0 && place[roll] < at) || (step < 0 && place[roll] > at)) {
            passes++;
            step = -step;
        }
        at = place[roll];  // viz: take
    }
    long long last = step > 0 ? at : n + 1 - at;
    int looks = (int)(passes - 1) * n + (int)last;
    return {passes, looks};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> pile(n);
    for (int& x : pile) cin >> x;
    auto [passes, looks] = sheetPasses(pile);
    cout << passes << ' ' << looks << '\n';
    return 0;
}
