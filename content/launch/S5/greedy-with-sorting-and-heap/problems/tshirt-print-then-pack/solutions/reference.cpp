#include <bits/stdc++.h>
using namespace std;

// Two stations in a row: the printer, then the packing table, both in the same order.
// Johnson's rule: orders that print faster than they pack go first, shortest print first;
// the others go last, longest pack first.
long long fastestFinish(const vector<long long>& printTime, const vector<long long>& packTime) {
    int n = printTime.size();
    vector<int> front, back;
    for (int i = 0; i < n; i++) (printTime[i] < packTime[i] ? front : back).push_back(i);
    sort(front.begin(), front.end(), [&](int x, int y) { return printTime[x] < printTime[y]; });
    sort(back.begin(), back.end(), [&](int x, int y) { return packTime[x] > packTime[y]; });
    front.insert(front.end(), back.begin(), back.end());
    long long printer = 0, packer = 0;
    for (int i : front) {
        long long a = printTime[i], b = packTime[i];
        printer += a;  // viz: print
        packer = max(packer, printer) + b;  // viz: pack
    }
    return packer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> printTime(n), packTime(n);
        for (int i = 0; i < n; i++) cin >> printTime[i] >> packTime[i];
        cout << fastestFinish(printTime, packTime) << '\n';
    }
    return 0;
}
