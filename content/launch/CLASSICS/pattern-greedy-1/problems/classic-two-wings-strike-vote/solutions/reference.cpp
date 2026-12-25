#include <bits/stdc++.h>
using namespace std;

// line has only 'N' and 'T'. Return "Neem" or "Teak".
string lastWing(const string& line) {
    int n = line.size();
    queue<int> neem, teak;
    for (int i = 0; i < n; i++) (line[i] == 'N' ? neem : teak).push(i);
    while (!neem.empty() && !teak.empty()) {
        int a = neem.front(), b = teak.front();
        neem.pop();
        teak.pop();
        if (a < b) neem.push(a + n);  // viz: nwin
        else teak.push(b + n);  // viz: twin
    }
    return neem.empty() ? "Teak" : "Neem";
}

int main() {
    string line;
    cin >> line;
    cout << lastWing(line) << '\n';
    return 0;
}
