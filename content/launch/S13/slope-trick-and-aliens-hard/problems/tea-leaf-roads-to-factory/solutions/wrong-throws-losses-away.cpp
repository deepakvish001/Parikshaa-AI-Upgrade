#include <bits/stdc++.h>
using namespace std;

typedef priority_queue<long long, vector<long long>, greater<long long>> Heap;

struct Branch {
    Heap small, large;                             // the same gains, smallest first and largest first
    long long fall = 0, free = 0, locked = 0, sure = 0;  // true gain = stored gain - fall
};

// Removes `much` kg from the top of the heap; returns the sum of their stored gains.
long long take(Heap& heap, vector<int>& kilos, long long much) {
    long long got = 0;
    while (much > 0) {
        long long code = heap.top();
        int i = code & 32767;
        long long part = min<long long>(much, kilos[i]);
        kilos[i] -= part;
        much -= part;
        got += part * (code >> 15);
        if (kilos[i] == 0) heap.pop();
    }
    return got;
}

const long long IMPOSSIBLE = LLONG_MIN;

// Lists are 1-based. Return the largest profit or IMPOSSIBLE.
long long leafProfit(int n, const vector<int>& stock, const vector<int>& price, const vector<int>& parent,
                     const vector<int>& toll, const vector<int>& low, const vector<int>& high) {
    vector<int> kilos = stock;  // what is still free of the leaves of each place
    vector<Branch> branch(n + 1);
    for (int i = 1; i <= n; i++) {
        branch[i].small.push(price[i] * 32768LL + i);
        branch[i].large.push(-price[i] * 32768LL + i);
        branch[i].free = stock[i];
    }
    for (int v = n; v > 1; v--) {
        Branch &b = branch[v], &p = branch[parent[v]];
        if (b.locked > high[v] || b.locked + b.free < low[v]) return IMPOSSIBLE;
        long long extra = b.locked + b.free - high[v];
        if (extra > 0) {
            take(b.small, kilos, extra);
            b.free -= extra;
        }
        long long more = low[v] - b.locked;
        if (more > 0) {
            b.sure += -take(b.large, kilos, more) - more * b.fall;
            b.locked += more;
            b.free -= more;
        }
        b.fall += toll[v];
        b.sure -= toll[v] * b.locked;
        p.locked += b.locked;
        p.sure += b.sure;
        p.free += b.free;
        if (p.small.size() < b.small.size()) {
            swap(p.small, b.small);
            swap(p.large, b.large);
            swap(p.fall, b.fall);
        }
        while (!b.small.empty()) {
            long long code = b.small.top(), gain = (code >> 15) + p.fall - b.fall;
            b.small.pop();
            int i = code & 32767;
            if (kilos[i] > 0 && gain < p.fall) {
                p.free -= kilos[i];
                kilos[i] = 0;
            }
            if (kilos[i] == 0) continue;
            p.small.push(gain * 32768 + i);
            p.large.push(-gain * 32768 + i);
        }
        b.large = Heap();  // viz: road
    }
    long long profit = branch[1].sure;
    for (Heap& heap = branch[1].small; !heap.empty(); heap.pop())
        profit += max(0LL, (heap.top() >> 15) - branch[1].fall) * kilos[heap.top() & 32767];
    return profit;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> stock(n + 1), price(n + 1), parent(n + 1), toll(n + 1), low(n + 1), high(n + 1);
    for (int i = 1; i <= n; i++) cin >> stock[i];
    for (int i = 1; i <= n; i++) cin >> price[i];
    for (int i = 2; i <= n; i++) cin >> parent[i] >> toll[i] >> low[i] >> high[i];
    long long profit = leafProfit(n, stock, price, parent, toll, low, high);
    if (profit == IMPOSSIBLE) cout << "IMPOSSIBLE\n";
    else cout << profit << '\n';
    return 0;
}
