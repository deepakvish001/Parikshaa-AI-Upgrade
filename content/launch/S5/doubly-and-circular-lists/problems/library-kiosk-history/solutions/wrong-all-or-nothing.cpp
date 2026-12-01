#include <bits/stdc++.h>
using namespace std;

// Wrong: "back k" first checks that k pages exist behind the current page, and if not,
// it does not move at all. The rule says to go back as far as possible (to the first
// page), so "back 9" with only 3 pages behind must still move 3 pages.
vector<string> name;
vector<int> prv, nxt;
int cur = 0;

int newNode(const string& page) {
    name.push_back(page);
    prv.push_back(-1);
    nxt.push_back(-1);
    return (int)name.size() - 1;
}

string move(long long k, bool back) {
    long long have = 0;
    for (int p = cur; (back ? prv[p] : nxt[p]) != -1 && have < k; p = back ? prv[p] : nxt[p]) have++;
    if (have < k) return name[cur];
    for (long long s = 0; s < k; s++) cur = back ? prv[cur] : nxt[cur];
    return name[cur];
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
        if (cmd == "visit") {
            int node = newNode(arg);
            prv[node] = cur;
            nxt[cur] = node;
            cur = node;
            out += name[cur];
        } else {
            out += move(stoll(arg), cmd == "back");
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
