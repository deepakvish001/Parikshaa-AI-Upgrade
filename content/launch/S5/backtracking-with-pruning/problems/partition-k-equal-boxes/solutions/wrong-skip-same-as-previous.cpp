#include <bits/stdc++.h>
using namespace std;

int k, target;
vector<int> lineW;      // weights along the line, heaviest first
vector<bool> used;   // used[p]: parcel at line position p is already in a truck
vector<int> truck;   // truck[p]: truck number (1..k) of line position p

bool loadTruck(int t, int start, int load, const vector<int>& freeAfter);

// Starts truck t (0-based) with the first free parcel; true when every parcel gets a truck.
bool openTruck(int t) {
    int n = lineW.size();
    // Base case: k - 1 trucks are full, so the free parcels weigh exactly target. They are the last truck.
    if (t == k - 1) {
        for (int p = 0; p < n; p++)
            if (!used[p]) truck[p] = t + 1;
        return true;
    }
    // freeAfter[p] = weight of the free parcels at line positions p, p + 1, ..., n - 1 (for the bound).
    vector<int> freeAfter(n + 1, 0);
    for (int p = n - 1; p >= 0; p--) freeAfter[p] = freeAfter[p + 1] + (used[p] ? 0 : lineW[p]);
    // Symmetry: the trucks are all alike, so a new truck always starts with the first free parcel.
    int first = 0;
    while (used[first]) first++;
    used[first] = true;
    truck[first] = t + 1;
    if (loadTruck(t, first + 1, lineW[first], freeAfter)) return true;
    used[first] = false;
    truck[first] = 0;
    return false;
}

// Adds parcels from line position start on to truck t, which already holds load.
bool loadTruck(int t, int start, int load, const vector<int>& freeAfter) {
    // The truck is exactly full: open the next one.
    if (load == target) return openTruck(t + 1);
    int n = lineW.size();
    int tried = -1;
    for (int p = start; p < n; p++) {
        // Bound: all free parcels from here on cannot fill the truck, and later p only have less.
        if (load + freeAfter[p] < target) break;
        int x = lineW[p];
        // Bug: skips a parcel that weighs the same as the one before it in the line, even when that
        // one sits in an earlier truck and was never tried here.
        if (p > start && lineW[p] == lineW[p - 1]) continue;
        if (used[p] || load + x > target) continue;
        used[p] = true;  // choose
        truck[p] = t + 1;
        if (loadTruck(t, p + 1, load + x, freeAfter)) return true;  // explore
        used[p] = false;
        truck[p] = 0;
        tried = x;
        // Fail fast: x filled the truck exactly and still failed, so no other choice here can work.
        if (load + x == target) break;
    }
    return false;
}

// Returns the truck (1..k) of every parcel in input order, or an empty vector when no packing exists.
vector<int> packTrucks(const vector<int>& w, int kk) {
    int n = w.size();
    k = kk;
    long long total = 0;
    int heaviest = 0;
    for (int x : w) {
        total += x;
        heaviest = max(heaviest, x);
    }
    // Prune 1: k equal loads need a total that k divides.
    if (total % k != 0) return {};
    target = (int)(total / k);
    // Prune 2: a parcel heavier than one truckload never fits.
    if (heaviest > target) return {};
    // The line: heaviest first, equal weights in input order.
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return w[a] > w[b]; });
    lineW.assign(n, 0);
    for (int p = 0; p < n; p++) lineW[p] = w[order[p]];
    used.assign(n, false);
    truck.assign(n, 0);
    if (!openTruck(0)) return {};
    vector<int> answer(n);
    for (int p = 0; p < n; p++) answer[order[p]] = truck[p];
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, kk;
    cin >> n >> kk;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    vector<int> answer = packTrucks(w, kk);
    if (answer.empty()) {
        cout << "NO\n";
    } else {
        cout << "YES\n";
        for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
