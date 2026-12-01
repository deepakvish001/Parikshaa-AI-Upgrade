#include <bits/stdc++.h>
using namespace std;

// Bug (speed): the answers are right, but the line is a vector and every serve calls
// erase(begin()), which moves every name behind it 1 place left. With 5 * 10^4 names waiting
// and 5 * 10^4 serves that is about 1.25 * 10^9 string moves. std::queue serves in O(1).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<string> line;
    string out, cmd, name;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "join") {
            cin >> name;
            line.push_back(name);
        } else if (cmd == "serve") {
            if (line.empty()) {
                out += "NOBODY\n";
            } else {
                out += line.front() + '\n';
                line.erase(line.begin());
            }
        } else {
            out += to_string(line.size()) + '\n';
        }
    }
    cout << out;
    return 0;
}
