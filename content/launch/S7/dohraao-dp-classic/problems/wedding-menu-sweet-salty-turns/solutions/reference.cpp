#include <bits/stdc++.h>
using namespace std;

int longestFeast(const string& a, const string& b) {
    int m = b.size();
    vector<int> sweet(m + 1, 0), salty(m + 1, 0);
    for (char c : a) {
        vector<int> ns = sweet, nt = salty;
        for (int j = 1; j <= m; j++) {
            ns[j] = max(ns[j], ns[j - 1]);
            nt[j] = max(nt[j], nt[j - 1]);
            if (b[j - 1] == c) {
                if (isupper((unsigned char)c)) ns[j] = max(ns[j], salty[j - 1] + 1);
                else nt[j] = max(nt[j], sweet[j - 1] + 1);
            }
        }
        sweet = ns, salty = nt;  // viz: dish
    }
    return max(sweet[m], salty[m]);
}

int main() {
    string a, b;
    cin >> a >> b;
    cout << longestFeast(a, b) << '\n';
    return 0;
}
