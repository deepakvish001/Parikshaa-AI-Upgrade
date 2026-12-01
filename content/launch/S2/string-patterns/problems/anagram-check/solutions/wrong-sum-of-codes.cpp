#include <bits/stdc++.h>
using namespace std;

// Wrong: compares the lengths and the sums of the letter codes. Different letters can give the
// same sum: a + d = 97 + 100 = 197 = 98 + 99 = b + c, so "ad" and "bc" are called anagrams.
bool isAnagram(const string& a, const string& b) {
    if (a.size() != b.size()) return false;
    long long sa = 0, sb = 0;
    for (char c : a) sa += c;
    for (char c : b) sb += c;
    return sa == sb;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string a, b;
        cin >> a >> b;
        cout << (isAnagram(a, b) ? "YES" : "NO") << '\n';
    }
    return 0;
}
