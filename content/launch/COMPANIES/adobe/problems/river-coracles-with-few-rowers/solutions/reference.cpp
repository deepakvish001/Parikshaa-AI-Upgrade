#include <bits/stdc++.h>
using namespace std;

// rows[i] is 1 if person i can row. Return the number of coracles, or -1.
int fewestCoracles(const vector<int>& weight, const vector<int>& rows, int limit) {
    vector<int> rowers, others;
    for (size_t i = 0; i < weight.size(); i++) (rows[i] ? rowers : others).push_back(weight[i]);
    sort(rowers.begin(), rowers.end());
    sort(others.rbegin(), others.rend());
    vector<int> fit;
    size_t j = 0;
    for (int w : others) {
        while (j < rowers.size() && rowers[j] + w <= limit) fit.push_back(rowers[j++]);
        if (fit.empty()) return -1;
        fit.pop_back();  // viz: carry
    }
    vector<int> left = fit;
    left.insert(left.end(), rowers.begin() + j, rowers.end());
    int low = 0, high = (int)left.size() - 1, pairs = 0;
    while (low < high) {
        if (left[low] + left[high] <= limit) pairs++, low++;  // viz: pair
        high--;
    }
    return (int)weight.size() - (int)others.size() - pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, limit;
    cin >> n >> limit;
    vector<int> weight(n), rows(n);
    for (int& x : weight) cin >> x;
    for (int& x : rows) cin >> x;
    cout << fewestCoracles(weight, rows, limit) << '\n';
    return 0;
}
