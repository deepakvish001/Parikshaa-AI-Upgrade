#include <bits/stdc++.h>
using namespace std;

// Wrong: updates the best word with >=, so on a tie the later palindrome replaces the earlier one
// and the last longest palindrome is printed instead of the first.
bool isPalindrome(const string& w) {
    int i = 0, j = (int)w.size() - 1;
    while (i < j) {
        if (w[i] != w[j]) return false;
        i++;
        j--;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    stringstream ss(line);
    string w, best;
    while (ss >> w) {
        if (isPalindrome(w) && w.size() >= best.size()) best = w;
    }
    if (best.empty()) cout << "NONE\n";
    else cout << best << ' ' << best.size() << '\n';
    return 0;
}
