#include <bits/stdc++.h>
using namespace std;

// A look ahead at S7. Stones 0 .. n-1 hold coins (some are fines, so negative).
// You start on stone 0, must end on stone n-1, and each jump goes 1 to k stones forward.
// best[i] = coins[i] + the largest best[j] for j in i-k .. i-1.
// That "largest in the last k" is a window maximum, so a deque makes it O(n).

long long seed = 7;
int nextRand(int m) {
    seed = (seed * 1103515245 + 12345) % 2147483648LL;
    return (int)(seed % m);
}

long long slowBest(const vector<int>& c, int k, long long& steps) {
    int n = c.size();
    vector<long long> best(n);
    best[0] = c[0];
    for (int i = 1; i < n; i++) {
        long long m = LLONG_MIN;
        for (int j = max(0, i - k); j < i; j++) {
            m = max(m, best[j]);
            steps++;
        }
        best[i] = c[i] + m;
    }
    return best[n - 1];
}

long long fastBest(const vector<int>& c, int k, long long& steps) {
    int n = c.size();
    vector<long long> best(n);
    deque<int> dq;  // indices j; best[j] falls from front to back
    best[0] = c[0];
    dq.push_back(0);
    for (int i = 1; i < n; i++) {
        if (dq.front() < i - k) dq.pop_front();  // too far back to jump from
        best[i] = c[i] + best[dq.front()];
        while (!dq.empty() && best[dq.back()] <= best[i]) {
            dq.pop_back();
            steps++;
        }
        dq.push_back(i);
        steps++;
    }
    return best[n - 1];
}

int main() {
    vector<int> coins = {3, -8, -2, 5, -9, -9, 4, 2};
    long long s1 = 0, s2 = 0;
    cout << "coins = 3 -8 -2 5 -9 -9 4 2, k = 2: slow " << slowBest(coins, 2, s1)
         << ", fast " << fastBest(coins, 2, s2) << "\n";

    int n = 100000, k = 1000;
    vector<int> c(n);
    for (int& x : c) x = nextRand(201) - 100;  // -100 .. 100
    s1 = 0;
    s2 = 0;
    long long a = slowBest(c, k, s1), b = fastBest(c, k, s2);
    cout << "n = " << n << ", k = " << k << ": slow " << a << " in " << s1 << " steps, fast " << b
         << " in " << s2 << " steps\n";
}
