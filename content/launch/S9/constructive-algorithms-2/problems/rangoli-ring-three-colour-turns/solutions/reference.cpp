#include <bits/stdc++.h>
using namespace std;

// Return the finished ring of n letters, or "" if no painting has turn score d.
string paintRing(int n, int d, const string& ring) {
    const string order = "RYG";
    vector<int> colour(n, -1), fixedAt;
    for (int i = 0; i < n; i++) {
        if (ring[i] != '.') {
            colour[i] = (int)order.find(ring[i]);
            fixedAt.push_back(i);
        }
    }
    if (fixedAt.empty()) {
        colour[0] = 0;
        fixedAt.push_back(0);
    }
    int m = fixedAt.size();
    vector<array<int, 4>> stretches;
    long long total = 0;
    for (int k = 0; k < m; k++) {
        int start = fixedAt[k], end = fixedAt[(k + 1) % m];
        int length = (end - start - 1 + n) % n + 1;
        int rest = (colour[end] - colour[start] + 3) % 3;
        if (rest % 2 != length % 2) rest += 3;
        int low = -length + (rest + length) % 6;
        if (low > length) return "";
        int high = length - ((length - rest) % 6 + 6) % 6;
        stretches.push_back({start, length, low, high});  // viz: cut
        total += low;
    }
    long long extra = d - total;
    if (extra < 0 || extra % 6 != 0) return "";
    for (auto& [start, length, low, high] : stretches) {
        int add = (int)min<long long>(extra, high - low);
        extra -= add;
        int ups = (length + low + add) / 2;
        int now = colour[start];
        for (int step = 1; step < length; step++) {
            now = (now + (step <= ups ? 1 : 2)) % 3;
            colour[(start + step) % n] = now;  // viz: paint
        }
    }
    if (extra) return "";
    string answer(n, 'R');
    for (int i = 0; i < n; i++) answer[i] = order[colour[i]];
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    string ring;
    cin >> n >> d >> ring;
    string answer = paintRing(n, d, ring);
    cout << (answer.empty() ? "-1" : answer) << '\n';
    return 0;
}
