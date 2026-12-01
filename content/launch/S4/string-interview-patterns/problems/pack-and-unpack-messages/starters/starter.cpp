#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string kind;
        cin >> kind;
        if (kind == "ENCODE") {
            int k;
            cin >> k;
            vector<string> words(k);
            for (auto &w : words) cin >> w;
            // TODO: pack the words as <length>#<word> and add the packed string to out
        } else {
            string s;
            cin >> s;
            // TODO: unpack s and add "<count> <word> <word> ..." to out
        }
    }
    cout << out;
    return 0;
}
