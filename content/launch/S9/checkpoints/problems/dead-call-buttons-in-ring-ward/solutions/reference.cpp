#include <bits/stdc++.h>
using namespace std;

// low is the number L. ask(i) is true if the button of bed i is dead. Return {first, last}.
pair<int, int> findDead(int n, int low, const function<bool(int)>& ask) {
    vector<int> spots;
    vector<bool> seen;
    for (long long bed = 1; bed <= n; bed += low) {
        spots.push_back((int)bed);
        seen.push_back(ask((int)bed));  // viz: probe
    }
    int first = 0, last = 0, count = spots.size();
    for (int j = 0; j < count; j++) {
        int p = (j + count - 1) % count;
        if (seen[j] == seen[p]) continue;
        long long before = spots[p];
        int lo = 0, hi = (int)(((spots[j] - before) % n + n) % n);
        while (hi - lo > 1) {
            int mid = lo + (hi - lo) / 2;
            bool dead = ask((int)((before - 1 + mid) % n + 1));
            if (dead == (bool)seen[p]) lo = mid;
            else hi = mid;
        }
        if (seen[j]) first = (int)((before - 1 + hi) % n + 1);
        else last = (int)((before - 1 + lo) % n + 1);
    }
    return {first, last};
}

int main() {
    int n, low, s, length;
    cin >> n >> low >> s >> length;
    int bits = 0;
    while ((1LL << bits) < low) bits++;
    long long limit = ((long long)n + low - 1) / low + 2 * bits, used = 0;
    function<bool(int)> ask = [&](int bed) {
        if (++used > limit) {
            cout << "Too many questions" << endl;
            exit(0);
        }
        return (((long long)bed - s) % n + n) % n < length;
    };
    auto [first, last] = findDead(n, low, ask);
    cout << first << ' ' << last << '\n';
    return 0;
}
