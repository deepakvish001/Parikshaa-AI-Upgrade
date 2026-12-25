#include <bits/stdc++.h>
using namespace std;

// pack i: price[i] rupees for gram[i] grams; offer k: x[k] rupees for y[k] grams. Return {lower, equal} per offer.
vector<pair<int, int>> countCheaper(int n, int q, const vector<long long>& price, const vector<long long>& gram,
                                    const vector<long long>& x, const vector<long long>& y) {
    vector<pair<long long, long long>> packs;
    for (int i = 0; i < n; i++) packs.push_back({price[i], gram[i]});
    sort(packs.begin(), packs.end(), [](const pair<long long, long long>& a, const pair<long long, long long>& b) {
        return a.first * b.second < b.first * a.second;
    });
    vector<pair<int, int>> result;
    for (int k = 0; k < q; k++) {
        long long money = x[k], weight = y[k];
        auto first = [&](long long limit) {
            int low = 0, high = n;
            while (low < high) {
                int mid = (low + high) / 2;
                if ((int)packs[mid].first * (int)weight - (int)money * (int)packs[mid].second < (int)limit)
                    low = mid + 1;
                else
                    high = mid;
            }
            return low;
        };
        int start = first(0);
        int stop = first(1);
        result.push_back({start, stop - start});  // viz: offer
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> price(n), gram(n), x(q), y(q);
    for (int i = 0; i < n; i++) cin >> price[i] >> gram[i];
    for (int k = 0; k < q; k++) cin >> x[k] >> y[k];
    for (auto& [lower, equal] : countCheaper(n, q, price, gram, x, y)) cout << lower << ' ' << equal << '\n';
    return 0;
}
