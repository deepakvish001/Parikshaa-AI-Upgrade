#include <bits/stdc++.h>
using namespace std;

// Return true if the letter c is a, e, i, o or u, small or capital.
bool isVowel(char c) {
    // TODO: your code here
    return false;
}

// Return how many letters of w are vowels. Tip: use isVowel.
int countVowels(const string& w) {
    // TODO: your code here
    return 0;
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
        int v = countVowels(w);
        out += to_string(v) + " " + to_string((int)w.size() - v) + "\n";
    }
    cout << out;
    return 0;
}
