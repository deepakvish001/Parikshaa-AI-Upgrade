#include <bits/stdc++.h>
using namespace std;

// start[i], end[i] are request i. Return 1 (accepted) or 0 for each request.
vector<int> acceptBookings(const vector<int>& start, const vector<int>& end) {
    vector<pair<int, int>> taken, twice;
    vector<int> answer;
    for (size_t i = 0; i < start.size(); i++) {
        int s = start[i], e = end[i];  // viz: ask
        bool fine = true;
        for (auto& t : twice) {
            if (s <= t.second && t.first <= e) {
                fine = false;
                break;
            }
        }
        if (fine) {
            for (auto& t : taken) {
                if (s < t.second && t.first < e) twice.push_back({std::max(s, t.first), std::min(e, t.second)});
            }
            taken.push_back({s, e});
        }
        answer.push_back(fine ? 1 : 0);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> start(n), end(n);
    for (int i = 0; i < n; i++) cin >> start[i] >> end[i];
    for (int flag : acceptBookings(start, end)) cout << (flag ? "YES" : "NO") << '\n';
    return 0;
}
