#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void middleReport(vector<int>& time, int& mid, long long& ahead, long long& behind) {
    size_t k = (time.size() - 1) / 2;
    for (size_t i = 0; i <= k; i++) {
        size_t best = i;
        for (size_t j = i + 1; j < time.size(); j++) {
            if (time[j] < time[best]) best = j;
        }
        swap(time[i], time[best]);
    }
    mid = time[k];
    ahead = 0;
    behind = 0;
    for (size_t i = 0; i < k; i++) ahead += mid - time[i];
    for (size_t i = k + 1; i < time.size(); i++) behind += time[i] - mid;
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
