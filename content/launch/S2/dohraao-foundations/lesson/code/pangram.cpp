#include <bits/stdc++.h>
using namespace std;

int main() {
    string line;
    while (getline(cin, line)) {
        bool seen[26] = {false};
        for (char c : line) {
            if (c >= 'A' && c <= 'Z') c = (char)(c - 'A' + 'a');
            if (c >= 'a' && c <= 'z') seen[c - 'a'] = true;
        }
        int missing = 0;
        for (int i = 0; i < 26; i++)
            if (!seen[i]) missing++;
        if (missing == 0) cout << "YES\n";
        else cout << "NO, " << missing << " letters missing\n";
    }
    return 0;
}
