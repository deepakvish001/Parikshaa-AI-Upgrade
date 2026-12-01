#include <bits/stdc++.h>
using namespace std;

// Wrong: B removes the letter to the RIGHT of the cursor (like the Delete key) instead of
// the letter to its left. With the cursor at the end of the text, it removes nothing.
const int HEAD = 0, TAIL = 1;
vector<char> ch = {0, 0};
vector<int> prv = {-1, HEAD}, nxt = {TAIL, -1};
int cur = HEAD;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        string cmd;
        cin >> cmd;
        if (cmd == "I") {
            string c;
            cin >> c;
            int node = (int)ch.size();
            ch.push_back(c[0]);
            int after = nxt[cur];
            prv.push_back(cur);
            nxt.push_back(after);
            nxt[cur] = node;
            prv[after] = node;
            cur = node;
        } else if (cmd == "B") {
            int victim = nxt[cur];
            if (victim != TAIL) {
                nxt[cur] = nxt[victim];
                prv[nxt[victim]] = cur;
            }
        } else if (cmd == "L") {
            if (cur != HEAD) cur = prv[cur];
        } else {
            if (nxt[cur] != TAIL) cur = nxt[cur];
        }
    }
    string text;
    for (int k = nxt[HEAD]; k != TAIL; k = nxt[k]) text += ch[k];
    cout << (text.empty() ? string("EMPTY") : text) << '\n';
    return 0;
}
