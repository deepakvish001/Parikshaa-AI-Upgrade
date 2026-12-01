#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the cadet behind cadet i (0 = none); slot n + 1 is spare and serves as a dummy in front of
// the head. Groups from the front have sizes 1, 2, 3, ...; every full group is reversed; a short last
// group is reversed only if it has an even number of cadets. Returns the new head.
int turnGroups(vector<int>& nxt, int n, int head) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int before = dummy;  // the cadet just before the current group
    int size = 1;
    while (nxt[before] != 0) {
        int cnt = 0;
        int p = nxt[before];
        while (p != 0 && cnt < size) {  // count the group, at most size cadets
            cnt++;
            p = nxt[p];
        }
        if (cnt < size && cnt % 2 == 1) {
            break;  // viz: keep
        }
        int first = nxt[before];
        int prev = 0;
        int cur = first;
        for (int step = 0; step < cnt; step++) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        nxt[before] = prev;  // viz: stitch
        nxt[first] = cur;
        before = first;  // the old first cadet is now the last of the group
        size++;
    }
    return nxt[dummy];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head;
        cin >> n >> head;
        vector<int> nxt(n + 2, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = turnGroups(nxt, n, head);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
