#include <bits/stdc++.h>
using namespace std;

// Mistake: keeps only letters (isalpha), so digits are skipped like punctuation. "Ab1 2ba" then
// looks like "abba" and is called YES, but its digits 1 and 2 do not match.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int t = stoi(line);
    for (int i = 0; i < t; i++) {
        getline(cin, line);
        if (!line.empty() && line.back() == '\r') line.pop_back();
        int l = 0, r = (int)line.size() - 1;
        string answer = "YES";
        while (l < r) {
            if (!isalpha((unsigned char)line[l])) l++;
            else if (!isalpha((unsigned char)line[r])) r--;
            else if (tolower((unsigned char)line[l]) != tolower((unsigned char)line[r])) {
                answer = "NO " + to_string(l + 1) + " " + to_string(r + 1);
                break;
            } else {
                l++;
                r--;
            }
        }
        cout << answer << "\n";
    }
    return 0;
}
