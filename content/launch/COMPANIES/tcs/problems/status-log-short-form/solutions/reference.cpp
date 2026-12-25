#include <bits/stdc++.h>
using namespace std;

string shortLog(const string& log) {
    string out;
    int n = log.size();
    int start = 0;
    while (start < n) {
        int end = start;
        bool capital = false;
        while (end < n && tolower(log[end]) == tolower(log[start])) {
            if (isupper(log[end])) capital = true;
            end++;
        }
        char letter = capital ? toupper(log[start]) : tolower(log[start]);
        int left = end - start;
        while (left > 0) {
            int size = left < 9 ? left : 9;
            out += size >= 3 ? to_string(size) + letter : string(size, letter);  // viz: write
            left -= size;
        }
        start = end;
    }
    return out;
}

int main() {
    string log;
    cin >> log;
    cout << shortLog(log) << '\n';
    return 0;
}
