#include <bits/stdc++.h>
using namespace std;

vector<string> runScript(const vector<string>& lines) {
    // ref maps a variable name to the id of the box it points to; a name that is missing, or -1, is null.
    // vals[id] is the number inside box id. Boxes are only ever added, never copied.
    // (ref is a local name here, so it hides std::ref.)
    unordered_map<string, int> ref;
    vector<long long> vals;
    auto boxOf = [&](const string& name) {
        auto it = ref.find(name);
        return it == ref.end() ? -1 : it->second;
    };
    vector<string> out;
    for (const string& line : lines) {
        istringstream ss(line);
        vector<string> p;
        string w;
        while (ss >> w) p.push_back(w);
        if (p[0] == "print") {
            int box = boxOf(p[1]);
            out.push_back(box == -1 ? "null" : to_string(vals[box]));  // viz: show
        } else if (p[0] == "same") {
            // Same box? Compare the arrows (box ids), never the numbers inside.
            out.push_back(boxOf(p[1]) == boxOf(p[2]) ? "YES" : "NO");  // viz: same
        } else if (p[0].size() > 4 && p[0].compare(p[0].size() - 4, 4, ".val") == 0) {
            // Change the box: every name that points to it sees the new number.
            vals[boxOf(p[0].substr(0, p[0].size() - 4))] = stoll(p[2]);  // viz: write
        } else if (p[2] == "new") {
            // A brand-new box; only this one name moves to it.
            vals.push_back(stoll(p[3]));
            ref[p[0]] = (int)vals.size() - 1;  // viz: new
        } else if (p[2] == "null") {
            ref[p[0]] = -1;  // viz: point
        } else {
            // Copy the arrow, not the box: both names now lead to one box.
            ref[p[0]] = boxOf(p[2]);  // viz: point
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int m = stoi(line);
    vector<string> lines(m);
    for (int i = 0; i < m; i++) getline(cin, lines[i]);
    vector<string> out = runScript(lines);
    string all;
    for (const string& s : out) {
        all += s;
        all += '\n';
    }
    cout << all;
    return 0;
}
