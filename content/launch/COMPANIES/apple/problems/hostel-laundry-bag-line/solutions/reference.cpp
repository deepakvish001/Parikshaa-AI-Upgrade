#include <bits/stdc++.h>
using namespace std;

// events[i] is {type, s, c}. Return {student, clothes} of each bag, front to back.
vector<pair<int, long long>> laundryLine(int limit, const vector<array<int, 3>>& events) {
    list<pair<int, long long>> line;
    unordered_map<int, list<pair<int, long long>>::iterator> where;
    for (auto& [kind, s, c] : events) {
        auto found = where.find(s);
        if (kind == 1) {
            if (found == where.end()) {
                line.push_back({s, 0});
                found = where.emplace(s, prev(line.end())).first;
            }
            found->second->second += c;  // viz: event
            if (found->second->second > limit) line.splice(line.end(), line, found->second);
        } else if (found != where.end()) {
            found->second->second -= c;  // viz: back
            if (found->second->second <= 0) {
                line.erase(found->second);
                where.erase(found);
            }
        }
    }
    return vector<pair<int, long long>>(line.begin(), line.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, limit;
    cin >> n >> limit;
    vector<array<int, 3>> events(n);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    auto result = laundryLine(limit, events);
    cout << result.size() << '\n';
    for (auto& [s, c] : result) cout << s << ' ' << c << '\n';
    return 0;
}
