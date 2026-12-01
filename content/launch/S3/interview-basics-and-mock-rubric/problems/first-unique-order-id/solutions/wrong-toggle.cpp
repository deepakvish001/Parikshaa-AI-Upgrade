#include <bits/stdc++.h>
using namespace std;

// Bug: keeps a set of "single" ids and toggles: add an id when it is not in the set,
// remove it when it is. A third copy is added back as if it were new. On sample 2
// (7 7 7 ...) the third 7 brings 7 back on the screen.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_set<string> single;
    deque<string> q;
    string out, x;
    for (int t = 0; t < n; t++) {
        cin >> x;
        if (single.count(x)) single.erase(x);
        else {
            single.insert(x);
            q.push_back(x);
        }
        while (!q.empty() && !single.count(q.front())) q.pop_front();
        out += q.empty() ? string("NONE") : q.front();
        out += '\n';
    }
    cout << out;
    return 0;
}
