#include <bits/stdc++.h>
using namespace std;

bool endsWith(const string& s, const string& t) {
    return s.size() >= t.size() && s.compare(s.size() - t.size(), t.size(), t) == 0;
}

// Runs the commands (each given as its words) and returns the printed lines.
vector<string> runScript(const vector<vector<string>>& cmds) {
    // Array pool: box i has val[i] and nxt[i]. Box 0 is never used, so 0 plays the role of null.
    vector<int> val(1, 0), nxt(1, 0);
    unordered_map<string, int> var;  // variable name -> the box it points to (0 = null)
    vector<string> out;
    for (const vector<string>& p : cmds) {
        if (p[0] == "print") {
            string name = p[1];
            int box = var[name];
            string line;
            while (box != 0) {
                if (!line.empty()) line += ' ';
                line += to_string(val[box]);
                box = nxt[box];
            }
            out.push_back(line.empty() ? "null" : line);  // viz: print
        } else if (endsWith(p[0], ".next")) {
            // X.next = Y: change the box X points to. Every name that points to it sees this.
            string name = p[0].substr(0, p[0].size() - 5);
            int box = var[name];
            int target = p[2] == "null" ? 0 : var[p[2]];
            nxt[box] = target;  // viz: link
        } else if (endsWith(p[0], ".val")) {
            string name = p[0].substr(0, p[0].size() - 4);
            int box = var[name];
            val[box] = stoi(p[2]);  // viz: setval
        } else if (p[2] == "new") {
            // X = new V: a brand-new box; only X moves.
            string name = p[0];
            val.push_back(stoi(p[3]));
            nxt.push_back(0);
            int box = (int)val.size() - 1;
            var[name] = box;  // viz: new
        } else if (endsWith(p[2], ".next")) {
            // X = Y.next: X moves to the box after Y's box. No box changes.
            string name = p[0];
            int box = nxt[var[p[2].substr(0, p[2].size() - 5)]];
            var[name] = box;  // viz: follow
        } else {
            // X = Y (or X = null): X moves to the same box as Y. No box is copied.
            string name = p[0];
            int box = p[2] == "null" ? 0 : var[p[2]];
            var[name] = box;  // viz: alias
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<vector<string>> cmds(m);
    for (int i = 0; i < m; i++) {
        // 2 words for print, 4 for "X = new V", 3 for every other command.
        string w0, eq, w2, w3;
        cin >> w0;
        if (w0 == "print") {
            cin >> w2;
            cmds[i] = {w0, w2};
            continue;
        }
        cin >> eq >> w2;
        if (w0.find('.') == string::npos && w2 == "new") {
            cin >> w3;
            cmds[i] = {w0, eq, w2, w3};
        } else {
            cmds[i] = {w0, eq, w2};
        }
    }
    string out;
    for (const string& line : runScript(cmds)) {
        out += line;
        out += '\n';
    }
    cout << out;
    return 0;
}
