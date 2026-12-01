// WRONG: 'cd -' moves to the previous folder but does not remember the folder it left.
// Two 'cd -' in a row should come back; this version stays in the previous folder.
#include <bits/stdc++.h>
using namespace std;

// Every folder on a path is a frame of a linked stack: frame k has a name and a parent frame.
// Frame 0 is the root "/" and is its own parent. A directory is just the index of its top frame,
// so cur and prev are two ints, and many directories share their lower frames.
vector<string> name = {""};
vector<int> parent = {0};
int cur = 0, prev_ = 0;

void changeDir(const string& path) {
    if (path == "-") {
        cur = prev_;  // BUG: prev_ is not set to the old cur, so a second 'cd -' stays here
        return;
    }
    int node = path[0] == '/' ? 0 : cur;
    size_t i = 0;
    while (i <= path.size()) {
        size_t j = path.find('/', i);
        if (j == string::npos) j = path.size();
        string part = path.substr(i, j - i);
        i = j + 1;
        if (part.empty() || part == ".") continue;  // the empty part before a leading '/', or "stay here"
        if (part == "..") {
            node = parent[node];  // the root is its own parent, so ".." at the root stays there
        } else {
            name.push_back(part);  // push a new frame on top of node
            parent.push_back(node);
            node = (int)name.size() - 1;
        }
    }
    prev_ = cur; cur = node;
}

string printDir() {
    vector<int> frames;
    for (int node = cur; node != 0; node = parent[node]) frames.push_back(node);
    string path;
    for (int k = (int)frames.size() - 1; k >= 0; k--) path += "/" + name[frames[k]];
    if (path.empty()) path = "/";
    return path;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    string line;
    getline(cin, line);
    q = stoi(line);
    string out;
    while (q--) {
        getline(cin, line);
        if (line == "pwd") {
            out += printDir();
            out += '\n';
        } else {
            changeDir(line.substr(3));
        }
    }
    cout << out;
    return 0;
}
