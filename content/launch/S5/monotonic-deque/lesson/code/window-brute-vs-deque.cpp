#include <bits/stdc++.h>
using namespace std;

// The maximum of every window of k elements, two ways:
// try every window again, or keep a monotonic deque of indices.

long long seed = 42;
int nextRand(int m) {  // a small random generator, the same in C++ and Java
    seed = (seed * 1103515245 + 12345) % 2147483648LL;
    return (int)(seed % m);
}

vector<int> bruteMax(const vector<int>& a, int k, long long& steps) {
    vector<int> res;
    for (int s = 0; s + k <= (int)a.size(); s++) {
        int best = a[s];
        for (int j = s; j < s + k; j++) {
            best = max(best, a[j]);
            steps++;
        }
        res.push_back(best);
    }
    return res;
}

vector<int> dequeMax(const vector<int>& a, int k, long long& moves) {
    deque<int> dq;  // indices; their values fall from front to back
    vector<int> res;
    for (int i = 0; i < (int)a.size(); i++) {
        while (!dq.empty() && a[dq.back()] <= a[i]) {  // they can never be a maximum again
            dq.pop_back();
            moves++;
        }
        dq.push_back(i);
        moves++;
        if (dq.front() <= i - k) {  // the front index has left the window
            dq.pop_front();
            moves++;
        }
        if (i >= k - 1) res.push_back(a[dq.front()]);
    }
    return res;
}

string show(const vector<int>& v) {
    string s;
    for (int x : v) s += (s.empty() ? "" : " ") + to_string(x);
    return s;
}

int main() {
    vector<int> a = {4, 2, 12, 3, 8, 5, 1, 7};
    long long steps = 0, moves = 0;
    cout << "a = " << show(a) << ", k = 3\n";
    cout << "brute: " << show(bruteMax(a, 3, steps)) << "\n";
    cout << "deque: " << show(dequeMax(a, 3, moves)) << "\n";

    int same = 0;
    for (int t = 0; t < 300; t++) {
        int n = 1 + nextRand(40), k = 1 + nextRand(n);
        vector<int> b(n);
        for (int& x : b) x = nextRand(6);  // small values, so many ties
        long long s1 = 0, s2 = 0;
        if (bruteMax(b, k, s1) == dequeMax(b, k, s2)) same++;
    }
    cout << "300 random arrays: " << same << " give the same answers\n";

    int n = 100000, k = 1000;
    vector<int> big(n);
    for (int& x : big) x = nextRand(1000000);
    steps = 0;
    moves = 0;
    vector<int> r1 = bruteMax(big, k, steps), r2 = dequeMax(big, k, moves);
    cout << "n = " << n << ", k = " << k << ": " << r1.size() << " windows, same = " << (r1 == r2 ? "yes" : "no") << "\n";
    cout << "brute steps = " << steps << "\n";
    cout << "deque moves = " << moves << " (at most 2n = " << 2 * n << ")\n";
}
