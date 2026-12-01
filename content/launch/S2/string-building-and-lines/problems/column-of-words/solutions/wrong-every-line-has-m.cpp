#include <bits/stdc++.h>
using namespace std;

// Wrong: finds m, the most words in a line, and then takes words[k][j] from EVERY line
// for j < m, as if every line had m words. On a shorter line words[k].at(j) is past
// the end and throws std::out_of_range, so the program crashes.
int main() {
    int n;
    cin >> n;
    string line;
    getline(cin, line);
    vector<vector<string>> words(n);
    size_t m = 0;
    for (int k = 0; k < n; k++) {
        getline(cin, line);
        stringstream ss(line);
        string w;
        while (ss >> w) words[k].push_back(w);
        m = max(m, words[k].size());
    }
    string out;
    for (size_t j = 0; j < m; j++) {
        for (int k = 0; k < n; k++) {
            if (k > 0) out += ' ';
            out += words[k].at(j);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
