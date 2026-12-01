#include <bits/stdc++.h>
using namespace std;

// Wrong: skips spaces and punctuation correctly but compares the characters as they are,
// so a capital never matches its small letter: "Top spot!" compares 'T' with 't' and says NO.
bool isCleanPalindrome(const string& line) {
    int i = 0, j = (int)line.size() - 1;
    while (i < j) {
        if (!isalnum((unsigned char)line[i])) i++;
        else if (!isalnum((unsigned char)line[j])) j--;
        else {
            if (line[i] != line[j]) return false;
            i++;
            j--;
        }
    }
    return true;
}

int main() {
    int t;
    cin >> t;
    string line;
    getline(cin, line);
    while (t--) {
        getline(cin, line);
        cout << (isCleanPalindrome(line) ? "YES" : "NO") << '\n';
    }
    return 0;
}
