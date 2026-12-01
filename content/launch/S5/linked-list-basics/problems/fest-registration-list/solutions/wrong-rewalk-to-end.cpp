#include <bits/stdc++.h>
using namespace std;

vector<int> val, nxt;

// Wrong (too slow): no tail pointer. Every append walks from the head to the last node first,
// so the k-th append costs k steps and n appends cost about n * n / 2 steps: 5 * 10^9 for n = 10^5.
void pushBack(int& head, int v) {
    int node = (int)val.size();
    val.push_back(v);
    nxt.push_back(0);
    if (head == 0) {
        head = node;
        return;
    }
    int last = head;
    while (nxt[last] != 0) last = nxt[last];
    nxt[last] = node;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        val.assign(1, 0);
        nxt.assign(1, 0);
        int head = 0;
        for (int i = 0; i < n; i++) {
            int v;
            cin >> v;
            pushBack(head, v);
        }
        int length = 0;
        string line;
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            length++;
            line += to_string(val[cur]);
            line += (nxt[cur] != 0 ? ' ' : '\n');
        }
        out += to_string(length) + "\n" + line;
    }
    cout << out;
    return 0;
}
