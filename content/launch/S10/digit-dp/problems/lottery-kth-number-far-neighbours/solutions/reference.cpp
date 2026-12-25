#include <bits/stdc++.h>
using namespace std;

// Return the k-th ticket for every k in ks.
vector<string> kthTickets(int d, const vector<long long>& ks) {
    const long long LIMIT = 1000000000000000000LL;
    const int ROWS = 130;
    static long long ways[ROWS][10];
    for (int c = 0; c < 10; c++) ways[0][c] = 1;
    for (int r = 1; r < ROWS; r++)
        for (int c = 0; c < 10; c++) {
            long long s = 0;
            for (int e = 0; e < 10; e++)
                if (abs(c - e) >= d) s = min(LIMIT, s + ways[r - 1][e]);
            ways[r][c] = s;
        }
    vector<string> answers;
    for (long long k : ks) {
        int length = 1;
        while (true) {
            long long total = 0;
            for (int c = 1; c < 10; c++) total = min(LIMIT, total + ways[length - 1][c]);
            if (k <= total) break;
            k -= total;
            length++;
        }
        string out;
        for (int r = length - 1; r >= 0; r--)
            for (int c = 0; c < 10; c++) {
                if ((out.empty() && c == 0) || (!out.empty() && abs(c - (out.back() - '0')) < d)) continue;
                if (k > ways[r][c]) {  // viz: try
                    k -= ways[r][c];
                } else {
                    out += char('0' + c);
                    break;
                }
            }
        answers.push_back(out);
    }
    return answers;
}

int main() {
    int d, q;
    cin >> d >> q;
    vector<long long> ks(q);
    for (auto& k : ks) cin >> k;
    for (const string& s : kthTickets(d, ks)) cout << s << '\n';
    return 0;
}
