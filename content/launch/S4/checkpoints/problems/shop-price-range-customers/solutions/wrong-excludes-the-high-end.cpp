#include <bits/stdc++.h>
using namespace std;

// asks holds {low, high}. Return one count for each.
vector<int> countInRange(vector<int> price, const vector<pair<int, int>>& asks) {
    sort(price.begin(), price.end());
    vector<int> answers;
    for (auto& [low, high] : asks) {
        auto start = lower_bound(price.begin(), price.end(), low);
        auto stop = lower_bound(price.begin(), price.end(), high);
        answers.push_back(stop - start);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> price(n);
    for (int& p : price) cin >> p;
    vector<pair<int, int>> asks(q);
    for (auto& a : asks) cin >> a.first >> a.second;
    for (int x : countInRange(price, asks)) cout << x << '\n';
    return 0;
}
