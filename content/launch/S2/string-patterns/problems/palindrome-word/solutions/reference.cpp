#include <bits/stdc++.h>
using namespace std;

// i walks in from the left, j from the right. They stop when they meet in the middle.
bool isPalindrome(const string& w) {
    int i = 0;
    int j = (int)w.size() - 1;
    while (i < j) {
        bool same = (w[i] == w[j]);  // viz: compare
        if (!same) return false;
        i++;
        j--;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string w;
        cin >> w;
        string answer = isPalindrome(w) ? "YES" : "NO";
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
