#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> bestRate(int L, const vector<int>& fare, const vector<int>& km) {
    int n = fare.size();
    long long top = 0, bottom = 1;
    for (int i = 0; i + L <= n; i++) {
        long long money = 0, road = 0;
        for (int j = i; j < n && j < i + 2 * L - 1; j++) {
            money += fare[j];
            road += km[j];
            if (j - i + 1 >= L) {
                if ((int)money * (int)bottom > (int)top * (int)road) {  // viz: stretch
                    top = money;
                    bottom = road;
                }
            }
        }
    }
    long long g = std::__gcd(top, bottom);
    return {top / g, bottom / g};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<int> fare(n), km(n);
    for (int& v : fare) cin >> v;
    for (int& v : km) cin >> v;
    auto answer = bestRate(L, fare, km);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
