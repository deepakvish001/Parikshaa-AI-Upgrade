#include <bits/stdc++.h>
using namespace std;

// The rake is a doubly linked list kept in two arrays: prv[x] and nxt[x] are the coaches in front
// of and behind coach x. Coach 0 is the engine (a sentinel at the front) and coach n + 1 is a
// sentinel at the far end, so no coach needs a special case.
// The pit line is a dead end: the coach sent last comes back first, so the coaches out are a stack.
int n;
vector<int> prv, nxt, pit;

void detachCoach(int x) {
    int a = prv[x], b = nxt[x];
    nxt[a] = b;  // unlink x: its neighbours now point at each other
    prv[b] = a;
    // x itself keeps prv[x] = a and nxt[x] = b: that is where it must come back.
    pit.push_back(x);  // viz: detach
}

// Returns the coach that came back, or 0 if the pit line was empty.
int putBack() {
    if (pit.empty()) return 0;
    int x = pit.back();
    pit.pop_back();
    // Every coach that left after x has already come back, so prv[x] and nxt[x] are next to each other again.
    int a = prv[x], b = nxt[x];
    nxt[a] = x;
    prv[b] = x;
    return x;  // viz: back
}

pair<int, int> neighbours(int x) {
    int front = prv[x];  // 0 is the engine: no coach in front
    int behind = nxt[x];
    if (behind == n + 1) behind = 0;  // the end sentinel: no coach behind
    return {front, behind};  // viz: ask
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> n >> q;
    prv.resize(n + 2);
    nxt.resize(n + 2);
    for (int i = 0; i <= n + 1; i++) {
        prv[i] = i - 1;
        nxt[i] = i + 1;
    }
    string out;
    for (int i = 0; i < q; i++) {
        char c;
        cin >> c;
        if (c == 'D') {
            int x;
            cin >> x;
            detachCoach(x);
        } else if (c == 'R') {
            putBack();
        } else {
            int x;
            cin >> x;
            auto [a, b] = neighbours(x);
            out += to_string(a);
            out += ' ';
            out += to_string(b);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
