#include <bits/stdc++.h>
using namespace std;

// Return the smallest total length of two blocks of sum t with no common parcel, or -1.
int twoBags(const vector<int>& w, int t) {
    int n = w.size();
    int none = n + 1;
    vector<int> best(n, none);
    int left = 0, total = 0, answer = none * 2, shortest = none;
    for (int right = 0; right < n; right++) {
        total += w[right];
        while (total > t) total -= w[left++];
        if (total == t) {
            int length = right - left + 1;
            if (left > 0) answer = min(answer, length + best[left - 1]);
            shortest = min(shortest, length);
        }
        best[right] = (total == t) ? right - left + 1 : none;
    }
    return answer <= n ? answer : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << twoBags(w, t) << '\n';
    return 0;
}
