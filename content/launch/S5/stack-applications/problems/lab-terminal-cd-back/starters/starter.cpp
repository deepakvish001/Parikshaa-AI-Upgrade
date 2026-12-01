#include <bits/stdc++.h>
using namespace std;

// Keep the folders as frames of a linked stack: name[k] and parent[k], frame 0 is the root.
// A directory is the index of its top frame. Do not copy a whole path on every command.
vector<string> name = {""};
vector<int> parent = {0};
int cur = 0, prev_ = 0;

// Apply "cd path". path is "-", "/", or names, "." and ".." joined by '/', maybe with a leading '/'.
void changeDir(const string& path) {
    // TODO: your code here
}

// Return the current directory as an absolute path, like "/" or "/home/ravi".
string printDir() {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
