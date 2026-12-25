#include <bits/stdc++.h>
using namespace std;

// Return the most whole litres whose weighted average fat is at least t.
long long mostMilk(int t, const vector<int>& litres, const vector<int>& fat) {
    vector<pair<int, int>> cans;
    for (size_t i = 0; i < fat.size(); i++) cans.push_back({fat[i], litres[i]});
    sort(cans.rbegin(), cans.rend());
    long long spare = 0;
    int total = 0;
    for (auto [f, amount] : cans) {
        long long change = (long long)amount * (f - t);
        if (spare + change >= 0) {
            spare += change;
            total += amount;  // viz: whole
        } else {
            total += spare / (t - f);  // viz: part
            break;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> litres(n), fat(n);
    for (int i = 0; i < n; i++) cin >> litres[i] >> fat[i];
    cout << mostMilk(t, litres, fat) << '\n';
    return 0;
}
