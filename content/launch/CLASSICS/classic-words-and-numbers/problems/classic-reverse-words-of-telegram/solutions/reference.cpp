#include <bits/stdc++.h>
using namespace std;

// Return the words of line in reverse order, one space between them.
string reverseWords(const string& line) {
    string out;
    out.reserve(line.size());
    int end = line.size();
    while (end > 0) {
        while (end > 0 && line[end - 1] == ' ') end--;
        int start = end;
        while (start > 0 && line[start - 1] != ' ') start--;
        if (start < end) {
            if (!out.empty()) out += ' ';
            out.append(line, start, end - start);  // viz: take
        }
        end = start;
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    cout << reverseWords(line) << '\n';
    return 0;
}
