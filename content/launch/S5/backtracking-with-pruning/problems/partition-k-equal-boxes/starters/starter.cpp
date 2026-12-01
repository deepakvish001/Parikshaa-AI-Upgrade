#include <bits/stdc++.h>
using namespace std;

int k, target;
vector<int> lineW;   // weights along the line, heaviest first
vector<bool> used;   // used[p]: parcel at line position p is already in a truck
vector<int> truck;   // truck[p]: truck number (1..k) of line position p

bool loadTruck(int t, int start, int load, const vector<int>& freeAfter);

// Start truck t with the first free parcel of the line, then call loadTruck.
// Return true when every parcel gets a truck.
bool openTruck(int t) {
    // TODO: your code here
    return false;
}

// Add parcels from line position start on to truck t, which already carries load.
// When the truck is exactly full, call openTruck(t + 1).
bool loadTruck(int t, int start, int load, const vector<int>& freeAfter) {
    // TODO: your code here
    return false;
}

// Return the truck (1..k) of every parcel in input order, or an empty vector when no packing exists.
vector<int> packTrucks(const vector<int>& w, int kk) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
