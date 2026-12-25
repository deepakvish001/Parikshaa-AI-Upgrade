#include <bits/stdc++.h>
using namespace std;

// Return the smallest total number of clinks.
long long totalClinks(const vector<int>& h, const vector<int>& b) {
    int n = h.size();
    vector<pair<int, int>> line(n), merged(n);
    for (int i = 0; i < n; i++) line[i] = {h[i], b[i]};
    long long total = 0;
    for (int width = 1; width < n; width *= 2) {
        for (int low = 0; low < n; low += 2 * width) {
            int mid = std::min(low + width, n), high = std::min(low + 2 * width, n);
            long long waiting = 0;
            for (int i = low; i < mid; i++) waiting += line[i].second;
            int i = low, at = low;
            for (int j = mid; j < high; j++) {
                while (i < mid && line[i].first <= line[j].first) {
                    waiting -= line[i].second;
                    merged[at++] = line[i++];  // viz: stay
                }
                total += line[j].second * waiting;
                merged[at++] = line[j];  // viz: pass
            }
            while (i < mid) merged[at++] = line[i++];
        }
        line = merged;
    }
    return (int)total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n), b(n);
    for (int& v : h) cin >> v;
    for (int& v : b) cin >> v;
    cout << totalClinks(h, b) << '\n';
    return 0;
}
