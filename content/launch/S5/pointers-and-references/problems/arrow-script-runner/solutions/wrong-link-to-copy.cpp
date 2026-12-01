#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

unordered_map<string, Node*> var;

Node* nodeOf(const string& w) { return w == "null" ? nullptr : var[w]; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    string out;
    for (int i = 0; i < m; i++) {
        string w0, eq, w2;
        cin >> w0;
        if (w0 == "print") {
            cin >> w2;
            Node* cur = nodeOf(w2);
            if (!cur) out += "null";
            for (bool first = true; cur; cur = cur->next, first = false) {
                if (!first) out += ' ';
                out += to_string(cur->val);
            }
            out += '\n';
            continue;
        }
        cin >> eq >> w2;
        if (w0.size() > 5 && w0.substr(w0.size() - 5) == ".next") {
            Node* x = var[w0.substr(0, w0.size() - 5)];
            Node* y = nodeOf(w2);
            // BUG: links a copy of Y's node instead of Y's node itself,
            // so later changes made through Y are not seen from X.
            x->next = y ? new Node(*y) : nullptr;
        } else if (w0.size() > 4 && w0.substr(w0.size() - 4) == ".val") {
            var[w0.substr(0, w0.size() - 4)]->val = stoi(w2);
        } else if (w2 == "new") {
            string v;
            cin >> v;
            var[w0] = new Node{stoi(v), nullptr};
        } else if (w2.size() > 5 && w2.substr(w2.size() - 5) == ".next") {
            var[w0] = var[w2.substr(0, w2.size() - 5)]->next;
        } else {
            var[w0] = nodeOf(w2);
        }
    }
    cout << out;
    return 0;
}
