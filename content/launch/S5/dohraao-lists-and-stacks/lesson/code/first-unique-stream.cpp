#include <bits/stdc++.h>
using namespace std;

// After each new letter, print the earliest letter that has come exactly once
// so far, or '#'. A queue keeps the letters in arrival order; the front is
// thrown away while it has been seen more than once.
long long pops = 0;

string firstUnique(const string& s) {
    int count[26] = {0};
    queue<char> q;
    string out;
    for (char c : s) {
        count[c - 'a']++;
        q.push(c);
        while (!q.empty() && count[q.front() - 'a'] > 1) {   // check empty first
            q.pop();
            pops++;
        }
        out += q.empty() ? '#' : q.front();
    }
    return out;
}

int main() {
    cout << "aabcbcd -> " << firstUnique("aabcbcd") << "\n";
    cout << "zz -> " << firstUnique("zz") << "\n";
    cout << "abcabc -> " << firstUnique("abcabc") << "\n";

    // A long stream: each letter enters the queue once and leaves at most once.
    string big;
    unsigned int x = 12345;
    for (int i = 0; i < 200000; i++) {
        x = x * 1103515245u + 12345u;
        big += char('a' + (x >> 16) % 26);
    }
    pops = 0;
    string r = firstUnique(big);
    long long hashes = count(r.begin(), r.end(), '#');
    cout << "200000 letters: " << hashes << " times '#', " << pops << " pops\n";
    return 0;
}
