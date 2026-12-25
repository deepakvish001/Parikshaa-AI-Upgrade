#include <bits/stdc++.h>
using namespace std;

// left[v] and right[v] are the assistants of v (0 for none). Return nxt of size n + 1.
vector<int> neighbours(int n, const vector<int>& left, const vector<int>& right) {
    vector<int> nxt(n + 1, 0);
    int head = 1;
    while (head) {
        int first = 0, last = 0;
        for (int person = head; person; person = nxt[person]) {
            for (int child : {left[person], right[person]}) {
                if (!child) continue;
                if (last) nxt[last] = child;
                else first = child;
                last = child;  // viz: take
            }
        }
        head = first;
    }
    return nxt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int v = 1; v <= n; v++) cin >> left[v] >> right[v];
    vector<int> nxt = neighbours(n, left, right);
    for (int v = 1; v <= n; v++) cout << nxt[v] << (v == n ? '\n' : ' ');
    return 0;
}
