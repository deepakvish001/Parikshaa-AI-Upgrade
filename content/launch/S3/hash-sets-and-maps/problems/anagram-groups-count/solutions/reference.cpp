#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

string nextWord() {
    while (pos < len && buf[pos] <= ' ') pos++;
    size_t start = pos;
    while (pos < len && buf[pos] > ' ') pos++;
    return string(buf + start, pos - start);
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = stoi(nextWord());
    unordered_map<string, int> cnt;
    cnt.reserve(2 * n);
    int best = 0;
    for (int i = 0; i < n; i++) {
        string key = nextWord();
        // Anagrams have the same letters, so they sort to the same key.
        sort(key.begin(), key.end());   // viz: key
        int now = ++cnt[key];   // viz: add
        best = max(best, now);
    }
    string out = to_string(cnt.size()) + " " + to_string(best) + "\n";   // viz: answer
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
