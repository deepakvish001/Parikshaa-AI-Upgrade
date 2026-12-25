#include <bits/stdc++.h>
using namespace std;

class TuckLine {
    vector<int> ahead, behind, group, tail;
    int head = 0, last = 0;

  public:
    TuckLine() : ahead(100001), behind(100001), group(100001), tail(100001) {}
    void join(int s, int c) {
        if (group[s]) return;
        int a = tail[c] ? tail[c] : last;
        int b = a ? behind[a] : head;
        ahead[s] = a; behind[s] = b; group[s] = c;
        if (a) behind[a] = s; else head = s;
        if (b) ahead[b] = s; else last = s;
        tail[c] = s;
    }
    void leave(int s) {
        int c = group[s];
        if (!c) return;
        int a = ahead[s], b = behind[s];
        if (tail[c] == s) tail[c] = a && group[a] == c ? a : 0;
        if (a) behind[a] = b; else head = b;
        if (b) ahead[b] = a; else last = a;
        group[s] = 0;
    }
    int serve() {
        int s = head;
        if (!s) return -1;
        leave(s);
        return s;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    TuckLine line;
    while (q--) {
        char op;
        int s, c;
        cin >> op;
        if (op == 'J') {
            cin >> s >> c;
            line.join(s, c);
        } else if (op == 'L') {
            cin >> s;
            line.leave(s);
        } else {
            cout << line.serve() << '\n';  // viz: op
        }
    }
    return 0;
}
