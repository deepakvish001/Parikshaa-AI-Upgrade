#include <bits/stdc++.h>
using namespace std;

struct Route {
    int company;
    vector<int> stops;
};

// Return the smallest number of rides, or -1.
int minRides(int n, const vector<Route>& routes) {
    if (n == 1) return 0;
    vector<vector<int>> through(n + 1);
    for (int i = 0; i < (int)routes.size(); i++)
        for (int s : routes[i].stops) through[s].push_back(i);
    vector<bool> used(routes.size()), twice(n + 1);
    vector<int> first(n + 1, -1);
    first[1] = 0;
    vector<array<int, 3>> waiting = {{1, 0, 0}};
    for (size_t head = 0; head < waiting.size(); head++) {
        auto [stop, last, rides] = waiting[head];
        for (int i : through[stop]) {  // viz: take
            int company = routes[i].company;
            if (used[i] || company == last) continue;
            used[i] = true;
            for (int s : routes[i].stops) {
                if (s == n) return rides + 1;
                if (first[s] < 0) {
                    first[s] = company;
                    waiting.push_back({s, company, rides + 1});
                } else if (!twice[s] && first[s] != company) {
                    twice[s] = true;
                    waiting.push_back({s, company, rides + 1});
                }
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Route> routes(m);
    for (auto& route : routes) {
        int size;
        cin >> route.company >> size;
        route.stops.resize(size);
        for (int& s : route.stops) cin >> s;
    }
    cout << minRides(n, routes) << '\n';
    return 0;
}
