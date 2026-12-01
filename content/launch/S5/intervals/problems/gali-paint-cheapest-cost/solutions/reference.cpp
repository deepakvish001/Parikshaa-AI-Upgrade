#include <bits/stdc++.h>
using namespace std;

struct Offer {
    int l, r, c;
};

// offers: this painter can paint any metre of [l, r) for c rupees per metre.
// Returns the cheapest cost to paint [0, length), or -1 if some metre has no offer.
long long cheapestPaint(int length, vector<Offer>& offers) {
    sort(offers.begin(), offers.end(), [](const Offer& a, const Offer& b) { return a.l < b.l; });
    int n = offers.size();
    // min-heap of (c, r) for the offers that have started; old ones are removed lazily
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    int i = 0, x = 0;
    long long total = 0;  // can reach 10^6 * 10^4 = 10^10: needs 64 bits
    while (x < length) {
        while (i < n && offers[i].l <= x) {
            heap.push({offers[i].c, offers[i].r});
            i++;
        }
        while (!heap.empty() && heap.top().second <= x) heap.pop();  // ended at or before x
        if (heap.empty()) return -1;                                  // nobody can paint metre x
        int c = heap.top().first, r = heap.top().second;
        int nxt = std::min(r, length);
        if (i < n) nxt = std::min(nxt, offers[i].l);
        total += (long long)c * (nxt - x);  // viz: paint
        x = nxt;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int length, n;
        cin >> length >> n;
        vector<Offer> offers(n);
        for (auto& o : offers) cin >> o.l >> o.r >> o.c;
        out += to_string(cheapestPaint(length, offers)) + "\n";
    }
    cout << out;
    return 0;
}
