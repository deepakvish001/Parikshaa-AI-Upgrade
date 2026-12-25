#include <bits/stdc++.h>
using namespace std;

// lots holds {kilograms, rupees}. Return the largest earning.
long long bestValue(int T, vector<int> speeds, vector<pair<int, int>> lots) {
    int m = speeds.size();
    sort(speeds.rbegin(), speeds.rend());
    vector<long long> limit(m + 1, 0);  // limit[k]: what k lots can get together
    for (int k = 0; k < m; k++) limit[k + 1] = limit[k] + (long long)speeds[k] * T;
    sort(lots.begin(), lots.end(), [](const pair<int, int>& a, const pair<int, int>& b) { return a.second > b.second; });
    vector<long long> largest;  // the m - 1 largest amounts so far, from large to small
    long long used = 0;
    unsigned int earned = 0;
    for (auto [kilos, rupees] : lots) {
        long long room = limit[m] - used, before = 0;
        for (size_t k = 0; k < largest.size(); k++) {
            room = min(room, limit[k + 1] - before);
            before += largest[k];
        }
        room = min(room, limit[largest.size() + 1] - before);
        long long give = min((long long)kilos, room);
        used += give;
        earned += give * rupees;  // viz: lot
        size_t place = largest.size();
        while (place > 0 && largest[place - 1] < give) place--;
        largest.insert(largest.begin() + place, give);
        if ((int)largest.size() == m) largest.pop_back();
    }
    return earned;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, T;
    cin >> n >> m >> T;
    vector<int> speeds(m);
    vector<pair<int, int>> lots(n);
    for (int& s : speeds) cin >> s;
    for (auto& [p, v] : lots) cin >> p >> v;
    cout << bestValue(T, speeds, lots) << '\n';
    return 0;
}
