#include <bits/stdc++.h>
using namespace std;

// Return the smallest finished strip that begins with shot, or "-1".
string finishStrip(int k, int L, const string& shot) {
    int total = 1;
    for (int i = 0; i < L; i++) total *= k;
    int nodes = total / k;
    vector<char> used(total, 0);
    long long code = 0;
    int len = shot.size();
    for (int i = 0; i < len; i++) {
        code = (code * k + (shot[i] - '0')) % total;
        if (i >= L - 1) {
            if (used[code]) return "-1";
            used[code] = 1;
        }
    }
    int left = total - (len - L + 1);
    vector<int> pointer(nodes, 0);
    vector<pair<int, int>> path = {{(int)(code % nodes), -1}};
    string digits;
    while (!path.empty()) {
        auto [node, came] = path.back();
        int d = pointer[node];
        int base = node * k;
        while (d < k && used[base + d]) d++;
        if (d < k) {
            pointer[node] = d + 1;
            used[base + d] = 1;
            path.push_back({(base + d) % nodes, d});  // viz: go
        } else {
            path.pop_back();
            if (came >= 0) digits += char('0' + came);  // viz: back
        }
    }
    if ((int)digits.size() != left) return "-1";
    reverse(digits.begin(), digits.end());
    return shot + digits;
}

int main() {
    int k, L;
    string shot;
    cin >> k >> L >> shot;
    cout << finishStrip(k, L, shot) << '\n';
    return 0;
}
