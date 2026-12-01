#include <bits/stdc++.h>
using namespace std;

// Lengths are capped at CAP: any length >= CAP is stored as CAP. Every p is at most 10^18 < CAP,
// so a capped length is still "longer than p", and that is all the search needs to know.
const long long CAP = 2000000000000000000LL;

// k * len, capped. k <= 999, so test before multiplying to avoid overflow.
long long capMul(long long k, long long len) {
    if (len > CAP / k) return CAP;
    return std::min(CAP, k * len);
}

vector<int> match;
vector<long long> body;

// One pass with an explicit stack: match[i] = index of the ']' closing the '[' at i,
// body[i] = decoded length inside it. Returns the decoded length of the whole code.
long long blockLengths(const string& s) {
    int n = s.size();
    match.assign(n, 0);
    body.assign(n, 0);
    vector<array<long long, 3>> st;  // frames: {index of '[', length before the block, multiplier}
    long long cur = 0, k = 0;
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
            cur = std::min(CAP, before + capMul(mult, cur));  // viz: close
        } else {
            cur = std::min(CAP, cur + 1);
        }
    }
    return cur;
}

char kthChar(const string& s, long long p) {
    long long total = blockLengths(s);
    if (p > total) return '-';
    int i = 0;
    while (true) {
        char c = s[i];
        if (isalpha((unsigned char)c)) {
            if (p == 1) return c;  // viz: found
            p--;
            i++;
            continue;
        }
        long long k = 0;
        while (isdigit((unsigned char)s[i])) k = k * 10 + (s[i++] - '0');
        int o = i;  // s[o] == '['
        long long size = capMul(k, body[o]);
        if (p <= size) {
            // The answer is inside this block. Every copy is the same, so go into one copy.
            p = (p - 1) % body[o] + 1;
            i = o + 1;  // viz: enter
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
        long long p;
        cin >> s >> p;
        out += kthChar(s, p);
        out += '\n';
    }
    cout << out;
    return 0;
}
