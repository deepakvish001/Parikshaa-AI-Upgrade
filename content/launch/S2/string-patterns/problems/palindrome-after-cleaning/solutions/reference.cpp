#include <bits/stdc++.h>
using namespace std;

// A letter of either case or a digit counts; spaces and punctuation do not.
bool isAlnum(char ch) {
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9');
}

// A capital moves down by the same gap as 'A' to 'a'; anything else stays.
char toLower(char ch) {
    if (ch >= 'A' && ch <= 'Z') return (char)(ch - 'A' + 'a');
    return ch;
}

// Two pointers: i from the left, j from the right. A side that stands on a character
// we ignore moves on alone. When both stand on letters or digits, compare them as small
// letters; a mismatch means NO, a match moves both inwards. No cleaned copy is built.
bool isCleanPalindrome(const string& line) {
    int i = 0;
    int j = (int)line.size() - 1;
    while (i < j) {
        if (!isAlnum(line[i])) {
            i++;
        } else if (!isAlnum(line[j])) {
            j--;
        } else {
            char a = toLower(line[i]);
            char b = toLower(line[j]);
            if (a != b) {  // viz: compare
                return false;
            }
            i++;
            j--;
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string line;
    getline(cin, line);  // finish the line that held t
    string out;
    while (t--) {
        getline(cin, line);
        if (!line.empty() && line.back() == '\r') line.pop_back();
        string answer = isCleanPalindrome(line) ? "YES" : "NO";
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
