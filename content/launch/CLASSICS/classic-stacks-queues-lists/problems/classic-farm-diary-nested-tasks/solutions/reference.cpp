#include <bits/stdc++.h>
using namespace std;

// val, after, side use entries 1..n. Return the work codes in order.
vector<int> flattenDiary(int n, const vector<int>& val, const vector<int>& after, const vector<int>& side) {
    vector<int> answer, waiting;
    int node = 1;
    while (node) {
        answer.push_back(val[node]);  // viz: visit
        if (side[node]) {
            if (after[node]) waiting.push_back(after[node]);
            node = side[node];
        } else if (after[node]) {
            node = after[node];
        } else if (!waiting.empty()) {
            node = waiting.back();
            waiting.pop_back();
        } else {
            node = 0;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1), after(n + 1), side(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i];
    for (int i = 1; i <= n; i++) cin >> after[i];
    for (int i = 1; i <= n; i++) cin >> side[i];
    for (int code : flattenDiary(n, val, after, side)) cout << code << ' ';
    cout << '\n';
    return 0;
}
