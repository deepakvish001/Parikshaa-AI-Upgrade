#include <bits/stdc++.h>
using namespace std;

// Return for each camp the distance to the nearest earlier camp (-1 for the first).
vector<int> nearestCamps(const vector<int>& spots) {
    set<int> camps;
    vector<int> answers;
    for (int x : spots) {
        auto it = camps.lower_bound(x);
        int best = -1;
        if (it != camps.end()) best = *it - x;
        if (it != camps.begin()) {
            int behind = x - *prev(it);
            if (best < 0 || behind < best) best = behind;
        }
        camps.clear(); camps.insert(x);
        answers.push_back(best);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> spots(n);
    for (int& x : spots) cin >> x;
    for (int answer : nearestCamps(spots)) cout << answer << ' ';
    cout << '\n';
    return 0;
}
