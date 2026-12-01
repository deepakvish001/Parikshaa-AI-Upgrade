#include <bits/stdc++.h>
using namespace std;

// A doubly linked list in arrays, with node 0 as a sentinel that closes the ring:
// nxt[0] is the first letter and prv[0] the last. Every key is O(1).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    string keys;
    cin >> k >> keys;
    k = (int)keys.size();
    vector<int> nxt(k + 1, 0), prv(k + 1, 0);
    vector<char> ch(k + 1, '^');
    int cur = 0, used = 0, size = 0;  // cur: the node just left of the cursor
    auto linkAfter = [&](int a, int x) {
        int b = nxt[a];
        prv[x] = a, nxt[x] = b, nxt[a] = x, prv[b] = x;
    };
    auto unlink = [&](int x) {
        int a = prv[x], b = nxt[x];
        nxt[a] = b, prv[b] = a;
    };
    for (char key : keys) {
        if (key >= 'a') {
            ch[++used] = key;
            linkAfter(cur, used);
            cur = used;
            size++;
        } else if (key == 'L') {
            if (cur != 0) cur = prv[cur];
        } else if (key == 'R') {
            if (nxt[cur] != 0) cur = nxt[cur];
        } else if (key == 'B') {
            if (cur != 0) {  // at the start there is nothing to erase
                unlink(cur);
                cur = prv[cur];
                size--;
            }
        } else if (key == 'D') {
            if (nxt[cur] != 0) {  // at the end there is nothing to erase
                unlink(nxt[cur]);
                size--;
            }
        } else if (key == 'H') {
            cur = 0;
        } else {
            cur = prv[0];
        }
        char left = ch[cur];                                                   // viz: key
        (void)left;
    }
    string text;
    text.reserve(size);
    for (int x = nxt[0]; x != 0; x = nxt[x]) text += ch[x];
    if (text.empty()) text = "EMPTY";
    cout << text << "\n";                                                      // viz: answer
    return 0;
}
