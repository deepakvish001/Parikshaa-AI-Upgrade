#include <bits/stdc++.h>
using namespace std;

// rating is in final table order. Return the number of big upsets.
long long countUpsets(const vector<int>& rating, int D) {
    vector<int> values = rating;
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int len = values.size();
    vector<int> tree(len + 1, 0);
    long long total = 0;
    for (int value : rating) {
        int i = lower_bound(values.begin(), values.end(), value - D) - values.begin();
        int below = 0;
        for (; i > 0; i &= i - 1) below += tree[i];
        total += below;
        i = lower_bound(values.begin(), values.end(), value) - values.begin() + 1;
        for (; i <= len; i += i & -i) tree[i]++;  // viz: team
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, D;
    cin >> n >> D;
    vector<int> rating(n);
    for (int& v : rating) cin >> v;
    cout << countUpsets(rating, D) << '\n';
    return 0;
}
