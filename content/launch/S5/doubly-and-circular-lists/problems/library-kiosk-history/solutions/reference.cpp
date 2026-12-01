#include <bits/stdc++.h>
using namespace std;

// Every opened page is a node in one array pool: node k has the page name[k],
// the link back prv[k] and the link forward nxt[k] (-1 = none).
vector<string> name;
vector<int> prv, nxt;
int cur = 0;

int newNode(const string& page) {
    name.push_back(page);
    prv.push_back(-1);
    nxt.push_back(-1);
    return (int)name.size() - 1;
}

string visitPage(const string& page) {
    // Open a new page right after the current one. nxt[cur] now points at the new
    // node, so the old forward part is cut off and can never be reached again.
    int node = newNode(page);
    prv[node] = cur;
    nxt[cur] = node;
    cur = node;  // viz: visit
    return name[cur];
}

string goBack(long long k) {
    // Walk back at most k pages; stop early at the first page (prv = -1).
    long long steps = 0;
    while (steps < k && prv[cur] != -1) {
        cur = prv[cur];
        steps++;
    }
    string page = name[cur];  // viz: back
    return page;
}

string goForward(long long k) {
    // Walk forward at most k pages; stop early at the last page (nxt = -1).
    long long steps = 0;
    while (steps < k && nxt[cur] != -1) {
        cur = nxt[cur];
        steps++;
    }
    string page = name[cur];  // viz: forward
    return page;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    newNode("home");
    string out;
    for (int i = 0; i < q; i++) {
        string cmd, arg;
        cin >> cmd >> arg;
        if (cmd == "visit") out += visitPage(arg);
        else if (cmd == "back") out += goBack(stoll(arg));
        else out += goForward(stoll(arg));
        out += '\n';
    }
    cout << out;
    return 0;
}
