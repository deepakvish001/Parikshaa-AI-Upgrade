#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int m = stoi(line);
    for (int k = 0; k < m; k++) {
        if (!getline(cin, line)) line.clear();   // 1 whole line of the speech
        // TODO: find the words (runs of letters) in line and count them without case
    }
    // TODO: print the most said word (the smallest on a tie) and its count, then the number of different words
    return 0;
}
