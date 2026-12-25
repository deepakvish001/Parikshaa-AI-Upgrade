#include <bits/stdc++.h>
using namespace std;

// Return the hook of every return in order, followed by the number of keys on a wrong hook.
vector<int> keyBoard(int n, int q, const vector<int>& kind, const vector<int>& room) {
    vector<int> where(n + 1), answer;
    iota(where.begin(), where.end(), 0);
    priority_queue<int, vector<int>, greater<int>> empty;
    for (int i = 0; i < q; i++) {
        int x = room[i];
        if (kind[i] == 1) {
            empty.push(where[x]);
            where[x] = 0;  // viz: take
        } else {
            where[x] = empty.top();
            empty.pop();
            answer.push_back(where[x]);  // viz: hang
        }
    }
    int wrong = 0;
    for (int x = 1; x <= n; x++)
        if (where[x] != 0 && where[x] != x) wrong++;
    answer.push_back(wrong);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> kind(q), room(q);
    for (int i = 0; i < q; i++) cin >> kind[i] >> room[i];
    for (int v : keyBoard(n, q, kind, room)) cout << v << '\n';
    return 0;
}
