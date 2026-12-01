#include <bits/stdc++.h>
using namespace std;

// Worked example 3. A watch records a heart rate every minute.
// Find the longest stretch of minutes in which max - min <= d.
// The window now grows and shrinks: right moves every step, left moves when the stretch breaks.
// One deque gives the max, one gives the min, both hold indices.

pair<int, int> longestCalm(const vector<int>& a, int d) {  // (length, start)
    deque<int> mx, mn;
    int left = 0, bestLen = 0, bestStart = 0;
    for (int right = 0; right < (int)a.size(); right++) {
        while (!mx.empty() && a[mx.back()] <= a[right]) mx.pop_back();
        mx.push_back(right);
        while (!mn.empty() && a[mn.back()] >= a[right]) mn.pop_back();
        mn.push_back(right);
        while (a[mx.front()] - a[mn.front()] > d) {  // too wide: drop the oldest minute
            left++;
            if (mx.front() < left) mx.pop_front();
            if (mn.front() < left) mn.pop_front();
        }
        if (right - left + 1 > bestLen) {
            bestLen = right - left + 1;
            bestStart = left;
        }
    }
    return {bestLen, bestStart};
}

pair<int, int> bruteCalm(const vector<int>& a, int d) {
    int bestLen = 0, bestStart = 0;
    for (int s = 0; s < (int)a.size(); s++) {
        int hi = a[s], lo = a[s];
        for (int e = s; e < (int)a.size(); e++) {
            hi = max(hi, a[e]);
            lo = min(lo, a[e]);
            if (hi - lo > d) break;
            if (e - s + 1 > bestLen) {
                bestLen = e - s + 1;
                bestStart = s;
            }
        }
    }
    return {bestLen, bestStart};
}

long long seed = 2026;
int nextRand(int m) {
    seed = (seed * 1103515245 + 12345) % 2147483648LL;
    return (int)(seed % m);
}

int main() {
    vector<int> rate = {72, 75, 71, 80, 78, 77, 79, 76, 90, 88, 86};
    for (int d : {3, 4, 10}) {
        auto [len, start] = longestCalm(rate, d);
        cout << "d = " << d << ": longest calm stretch has " << len << " minutes, from minute " << start
             << " to " << start + len - 1 << "\n";
    }
    int same = 0;
    for (int t = 0; t < 500; t++) {
        int n = 1 + nextRand(30), d = nextRand(5);
        vector<int> b(n);
        for (int& x : b) x = nextRand(8);
        if (longestCalm(b, d) == bruteCalm(b, d)) same++;
    }
    cout << "500 random tests against the double loop: " << same << " match\n";
}
