#include <bits/stdc++.h>
using namespace std;

// page is sorted; every number is there twice except one. Return that one.
int lonelyToken(const vector<int>& page, int size) {
    int lo = 0, hi = size - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        mid -= mid % 2;
        if (page[mid] == page[mid + 1]) lo = mid + 2;  // viz: probe
        else hi = mid;
    }
    return page[lo];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d;
    cin >> d;
    vector<vector<int>> pages(d);
    for (auto& page : pages) {
        int k;
        cin >> k;
        page.resize(k);
        for (int& v : page) cin >> v;
    }
    int q;
    cin >> q;
    while (q--) {
        int day;
        cin >> day;
        cout << lonelyToken(pages[day - 1], pages[day - 1].size()) << '\n';
    }
    return 0;
}
