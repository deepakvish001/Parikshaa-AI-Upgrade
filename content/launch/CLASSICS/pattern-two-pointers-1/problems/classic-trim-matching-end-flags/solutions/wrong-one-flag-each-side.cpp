#include <bits/stdc++.h>
using namespace std;

int shortestRow(const string& s) {
    int i = 0, j = (int)s.size() - 1;
    while (i < j && s[i] == s[j]) {
        char c = s[i];
        i++;
        j--;
    }
    return max(j - i + 1, 0);
}

int main() {
    string s;
    cin >> s;
    cout << shortestRow(s) << '\n';
    return 0;
}
