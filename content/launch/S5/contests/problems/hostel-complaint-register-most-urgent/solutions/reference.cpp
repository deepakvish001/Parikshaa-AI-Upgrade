#include <bits/stdc++.h>
using namespace std;

// line i is t[i], u[i], g[i]; u[i] == 0 is a visit. Return the answers of the visits.
vector<int> attend(int q, const vector<int>& t, const vector<int>& u, const vector<int>& g) {
    priority_queue<pair<long long, int>> growing, still;  // {key, -number}
    int total = 0;
    vector<int> out;
    for (int i = 0; i < q; i++) {
        if (u[i]) {
            total++;
            if (g[i]) growing.push({(long long)u[i] - t[i], -total});  // viz: add
            else still.push({u[i], -total});  // viz: keep
            continue;
        }
        bool useGrowing = !growing.empty();
        if (useGrowing && !still.empty()) {
            pair<long long, int> first = {growing.top().first + t[i], growing.top().second};
            useGrowing = first > still.top();
        }
        if (useGrowing) {
            out.push_back(-growing.top().second);  // viz: pick
            growing.pop();
        } else if (!still.empty()) {
            out.push_back(-still.top().second);  // viz: take
            still.pop();
        } else {
            out.push_back(-1);  // viz: none
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> t(q), u(q), g(q);
    for (int i = 0; i < q; i++) cin >> t[i] >> u[i] >> g[i];
    vector<int> out = attend(q, t, u, g);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
