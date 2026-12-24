#include <bits/stdc++.h>
using namespace std;

// Return the cut-off height after every tree.
vector<int> cutOffs(const vector<int>& h) {
    priority_queue<int, vector<int>, greater<int>> tall;
    priority_queue<int> rest;
    vector<int> answer;
    for (int t = 1; t <= (int)h.size(); t++) {
        int x = h[t - 1];
        if (!tall.empty() && x > tall.top()) {
            tall.push(x);
            x = tall.top();
            tall.pop();
        }
        rest.push(x);
        if ((int)tall.size() < (t + 2) / 3) {
            tall.push(rest.top());
            rest.pop();
        }
        answer.push_back(tall.top());  // viz: cut
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& v : h) cin >> v;
    for (int v : cutOffs(h)) cout << v << ' ';
    cout << '\n';
    return 0;
}
