#include <bits/stdc++.h>
using namespace std;

// Wrong: reads each "line" with cin >> line. That reads one word, not a whole line:
// it skips empty lines and stops at the first space, so the lengths are of words.
int main() {
    int n;
    cin >> n;
    string line, best = "";
    string out;
    for (int k = 0; k < n; k++) {
        line = "";
        cin >> line;
        out += to_string(line.size()) + "\n";
        if (line.size() > best.size()) best = line;
    }
    cout << out << best << '\n';
    return 0;
}
