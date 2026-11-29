#include <bits/stdc++.h>
using namespace std;

// Bug: the right key, but std::sort instead of stable_sort. std::sort is not stable, so 2
// players of the same team with the same rating can come out in the wrong order.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> name(n), team(n);
    vector<int> rating(n);
    for (int i = 0; i < n; i++) cin >> name[i] >> team[i] >> rating[i];
    vector<int> byTeam(n);
    iota(byTeam.begin(), byTeam.end(), 0);
    sort(byTeam.begin(), byTeam.end(), [&](int a, int b) {
        if (team[a] != team[b]) return team[a] < team[b];
        return a < b;
    });
    vector<int> first(n);
    int start = 0;
    for (int k = 0; k < n; k++) {
        int i = byTeam[k];
        if (k == 0 || team[i] != team[byTeam[k - 1]]) start = i;
        first[i] = start;
    }
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (first[a] != first[b]) return first[a] < first[b];
        return rating[a] > rating[b];
    });
    string out;
    for (int i : order) out += name[i] + '\n';
    cout << out;
    return 0;
}
