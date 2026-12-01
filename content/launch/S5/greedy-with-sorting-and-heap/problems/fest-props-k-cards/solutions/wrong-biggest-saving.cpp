#include <bits/stdc++.h>
using namespace std;

// Wrong: give the k cards to the props with the biggest saving full - card, decided once,
// then buy the cheapest prices first. A big saving on a prop that is still too expensive
// is useless, while a smaller saving could have made a cheap prop affordable.
int mostProps(const vector<long long>& full, const vector<long long>& card, int k, long long budget) {
    int n = full.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return full[a] - card[a] > full[b] - card[b]; });
    vector<long long> price;
    for (int j = 0; j < n; j++) price.push_back(j < k ? card[order[j]] : full[order[j]]);
    sort(price.begin(), price.end());
    int count = 0;
    for (long long x : price) {
        if (x > budget) break;
        budget -= x;
        count++;
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        long long m;
        cin >> n >> k >> m;
        vector<long long> full(n), card(n);
        for (int j = 0; j < n; j++) cin >> full[j] >> card[j];
        out += to_string(mostProps(full, card, k, m));
        out += '\n';
    }
    cout << out;
    return 0;
}
