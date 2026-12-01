#include <bits/stdc++.h>
using namespace std;

// The pool: node i has card number val[i] and next node nxt[i]; node 0 is null.
// head is the person at the counter, tail the last person in the line (0 when the line is empty).
vector<int> val, nxt;

int newNode(int v, int next) {
    val.push_back(v);
    nxt.push_back(next);
    return (int)val.size() - 1;
}

void join(int& head, int& tail, int v) {
    int node = newNode(v, 0);  // the new person is the last one: next is null
    if (head == 0) head = node;  // the line was empty: the new person is also the first
    else nxt[tail] = node;
    tail = node;  // viz: join
}

void vip(int& head, int& tail, int v) {
    int node = newNode(v, head);  // the new person stands in front of the old first person
    head = node;  // viz: vip
    if (tail == 0) tail = node;  // the line was empty: the new person is also the last
}

// Returns the card served, or 0 when the line is empty.
int serve(int& head, int& tail) {
    if (head == 0) return 0;
    int node = head;
    head = nxt[node];  // viz: serve
    if (head == 0) {
        tail = 0;  // viz: reset
    }
    return val[node];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int q;
        cin >> q;
        val.assign(1, 0);
        nxt.assign(1, 0);
        int head = 0, tail = 0;
        while (q--) {
            string op;
            cin >> op;
            if (op == "join") {
                int v;
                cin >> v;
                join(head, tail, v);
            } else if (op == "vip") {
                int v;
                cin >> v;
                vip(head, tail, v);
            } else {
                int got = serve(head, tail);
                out += (got != 0 ? to_string(got) : string("empty"));
                out += '\n';
            }
        }
        if (head == 0) out += "empty";
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(val[cur]);
            if (nxt[cur] != 0) out += ' ';
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
