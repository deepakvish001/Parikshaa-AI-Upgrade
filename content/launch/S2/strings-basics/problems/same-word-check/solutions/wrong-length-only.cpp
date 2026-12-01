#include <bits/stdc++.h>
using namespace std;

// Wrong: checks only that the two words have the same length, so rohan and rohit look SAME.
bool sameWord(const string& a, const string& b) {
    return a.size() == b.size();
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string a, b;
        cin >> a >> b;
        cout << (sameWord(a, b) ? "SAME" : "DIFFERENT") << '\n';
    }
    return 0;
}
