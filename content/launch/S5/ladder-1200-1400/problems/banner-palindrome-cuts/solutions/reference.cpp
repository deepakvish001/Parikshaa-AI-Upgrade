#include <bits/stdc++.h>
using namespace std;

// True if s[lo..hi] reads the same from both ends.
bool isMirror(const string& s, int lo, int hi) {
    while (lo < hi) {
        if (s[lo] != s[hi]) return false;
        lo++;
        hi--;
    }
    return true;
}

// pieces holds the pieces cut so far; they cover s[0..start-1].
void place(const string& s, int start, vector<string>& pieces, vector<string>& ways) {
    if (start == (int)s.size()) {
        string w;
        for (size_t i = 0; i < pieces.size(); i++) {
            if (i) w += ' ';
            w += pieces[i];
        }
        ways.push_back(w);  // viz: done
        return;
    }
    // Try the next piece s[start..end], the shortest first, so the ways come out in the asked order.
    for (int end = start; end < (int)s.size(); end++) {
        if (isMirror(s, start, end)) {
            pieces.push_back(s.substr(start, end - start + 1));  // viz: take
            place(s, end + 1, pieces, ways);
            pieces.pop_back();  // undo: the next piece length starts from the same state
        }
    }
}

vector<string> cutWays(const string& s) {
    vector<string> pieces, ways;
    place(s, 0, pieces, ways);
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    vector<string> ways = cutWays(s);
    string out = to_string(ways.size()) + "\n";
    for (const string& w : ways) out += w + "\n";
    cout << out;
    return 0;
}
