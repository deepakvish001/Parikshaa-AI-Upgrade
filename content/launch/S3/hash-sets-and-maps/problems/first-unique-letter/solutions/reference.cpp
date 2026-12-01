#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 20];
static size_t len, pos;

// Next word of lowercase letters as [start, start + length) inside buf.
pair<size_t, size_t> nextWord() {
    while (pos < len && (buf[pos] < 'a' || buf[pos] > 'z')) pos++;
    size_t start = pos;
    while (pos < len && buf[pos] >= 'a' && buf[pos] <= 'z') pos++;
    return {start, pos - start};
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int q = 0;
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') q = q * 10 + (buf[pos++] - '0');
    string out;
    for (int t = 0; t < q; t++) {
        auto [start, m] = nextWord();
        const char* s = buf + start;
        // 26 letters: an array is a hash map whose hash is ch - 'a', with no collisions.
        int cnt[26] = {0};
        for (size_t i = 0; i < m; i++) cnt[s[i] - 'a']++;
        int ans = -1;   // viz: count
        for (size_t i = 0; i < m; i++) {
            if (cnt[s[i] - 'a'] == 1) {
                ans = (int)i + 1;   // viz: found
                break;
            }
        }
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
