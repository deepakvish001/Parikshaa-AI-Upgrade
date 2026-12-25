#include <bits/stdc++.h>
using namespace std;

// Return 1 if Red is ahead, 2 if Blue is ahead, 0 for a tie.
int whoLeads(long long g1, long long s1, long long b1, long long g2, long long s2, long long b2) {
    array<long long, 3> red = {g1, g1 + s1 + b1, s1};
    array<long long, 3> blue = {g2, g2 + s2 + b2, s2};
    int answer = red == blue ? 0 : red > blue ? 1 : 2;  // viz: day
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    const char* words[] = {"TIE", "RED", "BLUE"};
    while (t--) {
        long long g1, s1, b1, g2, s2, b2;
        cin >> g1 >> s1 >> b1 >> g2 >> s2 >> b2;
        cout << words[whoLeads(g1, s1, b1, g2, s2, b2)] << '\n';
    }
    return 0;
}
