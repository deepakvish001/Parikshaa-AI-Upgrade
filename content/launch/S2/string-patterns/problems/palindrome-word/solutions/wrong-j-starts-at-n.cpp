#include <bits/stdc++.h>
using namespace std;

// Wrong: j starts at n instead of n - 1, and the loop runs while i <= j. The very first
// comparison reads w[n], one place past the last letter, so it never matches a real letter.
bool isPalindrome(const string& w) {
    int i = 0;
    int j = w.size();
    while (i <= j) {
        if (w[i] != w[j]) return false;
        i++;
        j--;
    }
    return true;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string w;
        cin >> w;
        cout << (isPalindrome(w) ? "YES" : "NO") << '\n';
    }
    return 0;
}
