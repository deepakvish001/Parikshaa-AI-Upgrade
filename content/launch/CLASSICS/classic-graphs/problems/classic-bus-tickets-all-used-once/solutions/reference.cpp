#include <bits/stdc++.h>
using namespace std;

// tickets holds {start, end} name pairs. Return the n + 1 stops in order.
vector<string> planTrip(const vector<pair<string, string>>& tickets) {
    map<string, vector<string>> ahead;
    for (auto& t : tickets) ahead[t.first].push_back(t.second);
    for (auto& entry : ahead) sort(entry.second.rbegin(), entry.second.rend());
    vector<string> stack = {"depot"}, done;
    while (!stack.empty()) {
        vector<string>& ends = ahead[stack.back()];
        if (!ends.empty()) {
            stack.push_back(ends.back());  // viz: ride
            ends.pop_back();
        } else {
            done.push_back(stack.back());  // viz: back
            stack.pop_back();
        }
    }
    reverse(done.begin(), done.end());
    return done;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<string, string>> tickets(n);
    for (auto& t : tickets) cin >> t.first >> t.second;
    vector<string> route = planTrip(tickets);
    for (size_t i = 0; i < route.size(); i++) cout << (i ? " " : "") << route[i];
    cout << '\n';
    return 0;
}
