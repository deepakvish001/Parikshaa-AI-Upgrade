// WRONG: keeps decoded lengths in unsigned 64-bit numbers with no cap. Lengths like 999^7 * 2 pass 2^64 and
// wrap around to a small number, so the search goes into the wrong copy or even prints - for a real position.
#include <bits/stdc++.h>
using namespace std;

// Lengths are capped at CAP: any length >= CAP is stored as CAP. Every p is at most 10^18 < CAP,
// so a capped length is still "longer than p", and that is all the search needs to know.
// BUG: no cap at all; lengths wrap around 2^64 when they grow past it.

// k * len, capped. k <= 999, so test before multiplying to avoid overflow.
unsigned long long capMul(unsigned long long k, unsigned long long len) {
    return k * len;  // BUG: wraps
}

vector<int> match;
vector<unsigned long long> body;

// One pass with an explicit stack: match[i] = index of the ']' closing the '[' at i,
// body[i] = decoded length inside it. Returns the decoded length of the whole code.
unsigned long long blockLengths(const string& s) {
    int n = s.size();
    match.assign(n, 0);
    body.assign(n, 0);
    vector<array<unsigned long long, 3>> st;  // frames: {index of '[', length before the block, multiplier}
    unsigned long long cur = 0, k = 0;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (isdigit((unsigned char)c)) {
            k = k * 10 + (c - '0');
        } else if (c == '[') {
            st.push_back({i, cur, k});
            cur = 0;
            k = 0;
        } else if (c == ']') {
            auto [o, before, mult] = st.back();
            st.pop_back();
            match[o] = i;
            body[o] = cur;
            cur = before + capMul(mult, cur);
        } else {
            cur = cur + 1;
        }
    }
    return cur;
}

char kthChar(const string& s, unsigned long long p) {
    unsigned long long total = blockLengths(s);
    if (p > total) return '-';
    int i = 0;
    while (true) {
        char c = s[i];
        if (isalpha((unsigned char)c)) {
            if (p == 1) return c;
            p--;
            i++;
            continue;
        }
        unsigned long long k = 0;
        while (isdigit((unsigned char)s[i])) k = k * 10 + (s[i++] - '0');
        int o = i;  // s[o] == '['
        unsigned long long size = capMul(k, body[o]);
        if (p <= size) {
            // The answer is inside this block. Every copy is the same, so go into one copy.
            p = (p - 1) % body[o] + 1;
            i = o + 1;
        } else {
            p -= size;
            i = match[o] + 1;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out, s;
    while (t--) {
        unsigned long long p;
        cin >> s >> p;
        out += kthChar(s, p);
        out += '\n';
    }
    cout << out;
    return 0;
}
