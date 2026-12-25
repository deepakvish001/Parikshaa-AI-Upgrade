#include <bits/stdc++.h>
using namespace std;

// which parities (bit 0: even, bit 1: odd) of d have b[i] = a[(i + d) % n] for all i
int turns(const vector<int>& a, const vector<int>& b) {
    int n = a.size(), mask = 0;
    vector<int> fail(n, 0);
    for (int i = 1, k = 0; i < n; i++) {
        while (k && b[i] != b[k]) k = fail[k - 1];
        if (b[i] == b[k]) k++;
        fail[i] = k;
    }
    for (int i = 0, k = 0; i < 2 * n - 1; i++) {
        int v = a[i % n];
        while (k && (k == n || v != b[k])) k = fail[k - 1];
        if (v == b[k]) k++;
        if (k == n) mask |= 1 << (i - n + 1) % 2;
    }
    return mask;
}

bool sameCards(vector<int> a, vector<int> b) {
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    return a == b;
}

// which parities of swaps turn a into b (the cards are the same); both if two cards are equal
int parities(const vector<int>& a, const vector<int>& b) {
    int n = a.size(), odd = 0;
    vector<pair<int, int>> place(n);
    for (int i = 0; i < n; i++) place[i] = {a[i], i};
    sort(place.begin(), place.end());
    for (int i = 1; i < n; i++)
        if (place[i].first == place[i - 1].first) return 3;
    vector<char> seen(n, 0);
    for (int start = 0; start < n; start++) {
        int i = start, length = 0;
        while (!seen[i]) {
            seen[i] = 1;  // viz: walk
            i = lower_bound(place.begin(), place.end(), make_pair(b[i], 0))->second;
            length++;
        }
        if (length) odd ^= (length - 1) % 2;
    }
    return 1 << odd;
}

// Return true if row a can become row b by reversing windows of exactly k cards.
bool canReach(int k, const vector<int>& a, const vector<int>& b) {
    int n = a.size();
    if (a == b) return true;
    vector<int> back(a.rbegin(), a.rend());
    if (n == k) return b == back;
    if (n == k + 1) {
        int straight = turns(a, b), mirror = turns(back, b);
        if (n % 2 == 1) return straight || mirror;
        return (straight & 1) || (mirror & 2);
    }
    if (k % 2 == 0) {
        if (!sameCards(a, b)) return false;
        return k % 4 == 2 || (parities(a, b) & 1);
    }
    vector<int> a1, b1, a2, b2;
    for (int i = 0; i < n; i++) {
        (i % 2 ? a2 : a1).push_back(a[i]);
        (i % 2 ? b2 : b1).push_back(b[i]);
    }
    if (!sameCards(a1, b1) || !sameCards(a2, b2)) return false;
    int first = parities(a1, b1);
    if (n == k + 2) {
        int m = a2.size(), allowed = 0;
        int straight = turns(a2, b2), mirror = turns(vector<int>(a2.rbegin(), a2.rend()), b2);
        for (int d = 0; d < 2; d++) {
            if (straight >> d & 1) allowed |= 1 << d * (m - 1) % 2;
            if (mirror >> d & 1) allowed |= 1 << ((m - 1) / 2 + d * (m - 1)) % 2;
        }
        return first & allowed;
    }
    if (k % 4 == 3) return true;
    int second = parities(a2, b2);
    if (k % 8 == 1) return (first & 1) && (second & 1);
    return first & second;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<int> a(n), b(n);
        for (int& v : a) cin >> v;
        for (int& v : b) cin >> v;
        cout << (canReach(k, a, b) ? "YES" : "NO") << '\n';
    }
    return 0;
}
