#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// Fill mid, ahead and behind. You may reorder time.
void middleReport(vector<int>& time, int& mid, long long& ahead, long long& behind) {
    mid = 0;
    ahead = 0;
    behind = 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> time(n);
    for (int& x : time) cin >> x;
    int mid = 0;
    long long ahead = 0, behind = 0;
    middleReport(time, mid, ahead, behind);
    cout << mid << ' ' << ahead << ' ' << behind << '\n';
    return 0;
}
