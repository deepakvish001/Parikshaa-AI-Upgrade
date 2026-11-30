#include <bits/stdc++.h>
using namespace std;

// Wrong: closes a run only when the next letter is different. The last run has no different
// letter after it, so it is never added: ddddffs gives d4f2 and loses s1.
string compress(const string& s) {
    string r = "";
    int count = 1;
    for (int k = 1; k < (int)s.size(); k++) {
        if (s[k] == s[k - 1]) {
            count++;
        } else {
            r += s[k - 1] + to_string(count);
            count = 1;
        }
    }
    return r;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << compress(s) << '\n';
    }
    return 0;
}
