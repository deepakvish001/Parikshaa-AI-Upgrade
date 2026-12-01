#include <bits/stdc++.h>
using namespace std;

string check(const string& line) {
    // TODO: keep only letters and digits, ignore case. Return "YES" if the line reads the same
    // both ways, else "NO i j" with the 1-based places of the first pair that does not match.
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int t = stoi(line);
    for (int i = 0; i < t; i++) {
        getline(cin, line);
        cout << check(line) << "\n";
    }
    return 0;
}
