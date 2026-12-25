#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

struct Report {
    int coldDay;
    int hotDay;
};

Report report(const vector<int>& temps, int l, int r) {
    auto ends = minmax_element(temps.begin() + (l - 1), temps.begin() + r);
    int cold = static_cast<int>(ends.first - temps.begin()) + 1;
    for (int i = cold; i < r; i++)
        if (temps[i] == *ends.first) cold = i + 1;
    int hot = static_cast<int>(ends.second - temps.begin()) + 1;
    return {cold, hot};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> temps(n);
    for (int& t : temps) cin >> t;
    while (q--) {
        int l, r;
        cin >> l >> r;
        Report x = report(temps, l, r);
        cout << x.coldDay << ' ' << temps[x.coldDay - 1] << ' ' << x.hotDay << ' ' << temps[x.hotDay - 1] << '\n';
    }
}
