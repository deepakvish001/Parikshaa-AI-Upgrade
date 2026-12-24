#include <bits/stdc++.h>
using namespace std;

// kinds[i] is 'I' or 'O'. Return {id, total minutes}, or {0, 0}.
pair<int, long long> longestReader(const vector<char>& kinds, const vector<int>& times, const vector<int>& ids, int close) {
    unordered_map<int, int> inside;
    unordered_map<int, long long> total;
    for (size_t i = 0; i < kinds.size(); i++) {
        const int member = ids[i];
        if (kinds[i] == 'I') {
            if (!inside.count(member)) inside[member] = times[i];  // viz: enter
            continue;
        }
        auto it = inside.find(member);
        if (it == inside.end()) continue;
        total[member] += times[i] - it->second;  // viz: leave
        inside.erase(it);
    }
    for (const auto& [member, start] : inside) {
        total[member] += close - start;  // viz: shut
    }
    pair<int, long long> best{0, 0};
    for (const auto& [member, minutes] : total) {
        if (minutes > best.second || (minutes == best.second && minutes > 0 && member < best.first)) best = {member, minutes};
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, close;
    cin >> n >> close;
    vector<char> kinds(n);
    vector<int> times(n), ids(n);
    for (int i = 0; i < n; i++) cin >> kinds[i] >> times[i] >> ids[i];
    auto [member, minutes] = longestReader(kinds, times, ids, close);
    cout << member << ' ' << minutes << '\n';
    return 0;
}
