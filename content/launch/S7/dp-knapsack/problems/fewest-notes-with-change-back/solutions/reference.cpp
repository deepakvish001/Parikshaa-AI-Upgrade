#include <bits/stdc++.h>
using namespace std;

int fewestNotes(int n, int x, const vector<int>& value) {
    int big = *max_element(value.begin(), value.end());
    int back = big * big, limit = x + back, none = 1000000000;
    vector<int> fewest(limit + 1, none);
    fewest[0] = 0;
    for (int v : value) {
        for (int s = v; s <= limit; s++) {
            if (fewest[s - v] + 1 < fewest[s]) fewest[s] = fewest[s - v] + 1;
        }
        int now = fewest[x];  // viz: value
        (void)now;
    }
    int answer = none;
    for (int r = 0; r <= back; r++) {
        if (fewest[x + r] < none && fewest[r] < none && fewest[x + r] + fewest[r] < answer) {
            answer = fewest[x + r] + fewest[r];  // viz: change
        }
    }
    return answer < none ? answer : -1;
}

int main() {
    int n, x;
    cin >> n >> x;
    vector<int> value(n);
    for (int& v : value) cin >> v;
    cout << fewestNotes(n, x, value) << '\n';
    return 0;
}
