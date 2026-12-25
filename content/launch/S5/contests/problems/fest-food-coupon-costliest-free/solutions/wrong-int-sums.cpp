#include <bits/stdc++.h>
using namespace std;

// return how many non-empty orders cost at most B when the costliest dish is free
long long countOrders(int n, long long B, vector<long long> price) {
    sort(price.begin(), price.end());
    int half = n / 2;
    long long answer = 0;
    vector<long long> cheap = {0};
    for (int i = 0; i < half; i++) {
        int m = cheap.size();
        for (int k = 0; k < m; k++) {
            if (cheap[k] <= B) answer++;
            cheap.push_back((int)(cheap[k] + price[i]));
        }
    }
    sort(cheap.begin(), cheap.end());
    vector<pair<long long, long long>> dear = {{0, 0}};  // {bill, total}
    for (int i = half; i < n; i++) {
        int m = dear.size();
        for (int k = 0; k < m; k++) {
            long long total = dear[k].second;
            dear.push_back({total, total + price[i]});
        }
    }
    for (size_t k = 1; k < dear.size(); k++) {
        int fit = upper_bound(cheap.begin(), cheap.end(), B - dear[k].first) - cheap.begin();
        answer += fit;  // viz: match
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long B;
    cin >> n >> B;
    vector<long long> price(n);
    for (long long& p : price) cin >> p;
    cout << countOrders(n, B, price) << '\n';
    return 0;
}
