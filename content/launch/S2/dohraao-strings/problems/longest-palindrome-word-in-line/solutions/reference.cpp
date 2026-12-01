#include <bits/stdc++.h>
using namespace std;

// Two indices walk in from both ends; one mismatch is enough to say no.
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
        bool pal = isPalindrome(w);  // viz: check
        if (pal && w.size() > best.size()) {
            best = w;  // viz: best
        }
    }
    if (best.empty()) cout << "NONE\n";
    else cout << best << ' ' << best.size() << '\n';
    return 0;
}
