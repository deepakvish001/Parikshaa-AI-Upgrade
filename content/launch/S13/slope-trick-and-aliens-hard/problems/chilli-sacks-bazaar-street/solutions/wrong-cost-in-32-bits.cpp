#include <bits/stdc++.h>
using namespace std;

typedef priority_queue<long long, vector<long long>, greater<long long>> Heap;

// Adds weight * max(0, at - x) and returns how much the minimum rises.
// A piece is place * 16 + weight; weight 15 never runs out.
long long tilt(Heap& near_, long long noff, Heap& far_, long long foff, long long at, int weight) {
    long long rise = 0;
    int moved = 0;
    while (weight > 0) {
        long long top = near_.top(), place = (top >> 4) + noff;
        int amount = top & 15;
        if (place >= at) break;
        int part = min(weight, amount);
        rise += part * (at - place);
        far_.push((-place - foff) * 16 + part);
        if (amount != 15) {
            near_.pop();
            if (part < amount) near_.push(top - part);
        }
        weight -= part;
        moved += part;
    }
    if (weight > 0) far_.push((-at - foff) * 16 + weight);
    if (moved > 0) near_.push((at - noff) * 16 + moved);
    return rise;
}

long long valueAt(Heap heap, long long off, long long at) {
    long long sum = 0;
    while (!heap.empty()) {
        long long gap = at - (heap.top() >> 4) - off;
        if (gap <= 0) break;
        sum += gap * (heap.top() & 15);
        heap.pop();
    }
    return sum;
}

// Return the smallest total cost, or -1.
long long cheapestMoves(int n, const vector<int>& stock, const vector<int>& low, const vector<int>& high,
                        const vector<int>& right, const vector<int>& left) {
    long long everything = 0, least = 0, most = 0;
    for (int i = 0; i < n; i++) {
        everything += stock[i];
        least += low[i];
        most += high[i];
    }
    if (everything < least || everything > most) return -1;
    Heap lheap, rheap;  // places in lheap are negated
    lheap.push(15);
    rheap.push(15);
    long long loff = 0, roff = 0, now = 0;
    int floor = 0;
    for (int i = 0; i + 1 < n; i++) {
        loff -= low[i];
        roff += high[i];
        now += stock[i];
        floor += tilt(rheap, roff, lheap, loff, now, right[i]);
        floor += tilt(lheap, loff, rheap, roff, -now, left[i]);  // viz: road
    }
    loff -= low[n - 1];
    roff += high[n - 1];
    return floor + valueAt(rheap, roff, everything) + valueAt(lheap, loff, -everything);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> stock(n), low(n), high(n), right(n - 1), left(n - 1);
    for (auto* v : {&stock, &low, &high, &right, &left})
        for (int& x : *v) cin >> x;
    cout << cheapestMoves(n, stock, low, high, right, left) << '\n';
    return 0;
}
