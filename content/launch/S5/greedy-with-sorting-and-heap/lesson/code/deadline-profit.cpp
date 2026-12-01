#include <bits/stdc++.h>
using namespace std;

// Worked example 1: a tailor takes orders. Each order needs 1 day, has a last
// day (deadline) and a fee. She sews one order per day, from day 1.
// Sort by deadline, heap by fee: push every fee into a min-heap, and when the
// heap holds more orders than the deadline allows, drop the smallest fee.
unsigned long long seed = 2026;
int rnd(int lo, int hi) {
    seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return lo + (int)(seed % (unsigned long long)(hi - lo + 1));
}

long long greedyFee(vector<array<int, 2>> ord) {  // {deadline, fee}
    sort(ord.begin(), ord.end());
    priority_queue<int, vector<int>, greater<int>> kept;
    long long total = 0;
    for (auto [d, fee] : ord) {
        kept.push(fee);
        total += fee;
        if ((int)kept.size() > d) { total -= kept.top(); kept.pop(); }
    }
    return total;
}

// Brute force: try every subset. A subset fits if, sorted by deadline,
// its i-th order (from 1) has deadline >= i.
long long bruteFee(vector<array<int, 2>> ord) {
    sort(ord.begin(), ord.end());
    int n = ord.size();
    long long best = 0;
    for (int mask = 0; mask < (1 << n); mask++) {
        long long sum = 0;
        int day = 0;
        bool ok = true;
        for (int i = 0; i < n; i++)
            if (mask >> i & 1) {
                day++;
                if (ord[i][0] < day) ok = false;
                sum += ord[i][1];
            }
        if (ok) best = max(best, sum);
    }
    return best;
}

string show(priority_queue<int, vector<int>, greater<int>> h) {  // a copy, smallest first
    string s = "{";
    while (!h.empty()) { s += (s.size() > 1 ? " " : "") + to_string(h.top()); h.pop(); }
    return s + "}";
}

int main() {
    vector<char> name = {'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'};
    vector<array<int, 2>> ord = {{2, 50}, {1, 35}, {2, 60}, {3, 20}, {3, 45}, {4, 30}, {4, 25}, {1, 70}};
    vector<int> idx(ord.size());
    iota(idx.begin(), idx.end(), 0);
    sort(idx.begin(), idx.end(), [&](int x, int y) { return ord[x] < ord[y]; });
    priority_queue<int, vector<int>, greater<int>> kept;
    long long total = 0;
    for (int i : idx) {
        auto [d, fee] = ord[i];
        kept.push(fee);
        total += fee;
        cout << "order " << name[i] << " (by day " << d << ", fee " << fee << "): ";
        if ((int)kept.size() > d) {
            cout << "too many for day " << d << ", drop " << kept.top() << " -> ";
            total -= kept.top();
            kept.pop();
        } else {
            cout << "keep -> ";
        }
        cout << show(kept) << "\n";
    }
    cout << "best total fee: " << total << "\n";

    int tests = 3000, same = 0;
    for (int t = 0; t < tests; t++) {
        int n = rnd(1, 10);
        vector<array<int, 2>> r(n);
        for (auto& o : r) o = {rnd(1, 5), rnd(1, 99)};
        if (greedyFee(r) == bruteFee(r)) same++;
    }
    cout << "random tests: " << same << " of " << tests << " match brute force\n";
}
