#include <bits/stdc++.h>
using namespace std;

// fwd: letter of s -> letter of t; back: letter of t -> letter of s.
unordered_map<char, char> fwd, back;

bool sameShape(const string& s, const string& t) {
    fwd.clear();
    back.clear();
    for (size_t i = 0; i < s.size(); i++) {
        char a = s[i], b = t[i];
        auto f = fwd.find(a);
        if (f != fwd.end() && f->second != b) return false;
        auto g = back.find(b);
        if (g != back.end() && g->second != a) return false;
        fwd[a] = b;
        back[b] = a;   // viz: link
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    fwd.reserve(64);
    back.reserve(64);
    string out, s, t;
    for (int j = 0; j < q; j++) {
        cin >> s >> t;
        out += sameShape(s, t) ? "YES\n" : "NO\n";   // viz: answer
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
