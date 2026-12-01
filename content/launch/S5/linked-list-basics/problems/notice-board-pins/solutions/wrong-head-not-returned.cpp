#include <bits/stdc++.h>
using namespace std;

vector<int> val, nxt;

// Wrong: head is passed by value and the new head is never returned.
// The change to head stays inside the function, so the caller's head is still 0 (null)
// and every board prints an empty line.
void pushFront(int head, int v) {
    int node = (int)val.size();
    val.push_back(v);
    nxt.push_back(head);
    head = node;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        val.assign(1, 0);
        nxt.assign(1, 0);
        int head = 0;
        for (int i = 0; i < n; i++) {
            int v;
            cin >> v;
            pushFront(head, v);
        }
        string line;
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            if (!line.empty()) line += ' ';
            line += to_string(val[cur]);
        }
        cout << line << '\n';
    }
    return 0;
}
