#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    vector<int> a(n);   // a[i] = 1 when chair i + 1 has a cousin
    int g = 0;          // the cousins; the block they end up in has exactly g chairs
    for (int i = 0; i < n; i++) {
        a[i] = s[i] - '0';
        g += a[i];
    }
    // inside = cousins already sitting in the window of g chairs that starts at chair start + 1
    int inside = 0;
    for (int i = 0; i < g; i++) inside += a[i];
    int best = inside;   // viz: first
    for (int start = 1; start < n; start++) {
        // the window turns 1 chair clockwise: chair start leaves, chair start + g joins (it may wrap past chair n)
        inside += a[(start + g - 1) % n] - a[start - 1];
        best = max(best, inside);   // viz: slide
    }
    // every empty chair inside the best window needs 1 cousin from outside: 1 swap each
    cout << g - best << '\n';
    return 0;
}
