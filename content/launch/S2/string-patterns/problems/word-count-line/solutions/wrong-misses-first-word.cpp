#include <bits/stdc++.h>
using namespace std;

// Wrong: counts a word only where a letter comes right after a space, so when the line
// starts with a letter the first word is never counted.
int countWords(const string& line) {
    int count = 0;
    for (int i = 1; i < (int)line.size(); i++) {
        if (line[i - 1] == ' ' && line[i] != ' ') count++;
    }
    return count;
}

int main() {
    string line;
    getline(cin, line);
    cout << countWords(line) << '\n';
    return 0;
}
