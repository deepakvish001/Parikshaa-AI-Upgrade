#include <bits/stdc++.h>
using namespace std;

// maker[i] is the company of signal i + 1; a ride is {l, r, a, b}. Return the answers in order.
vector<int> signalsChecked(int n, const vector<int>& maker, const vector<array<int, 4>>& rides) {
    vector<vector<int>> where(n + 1);
    for (int i = 0; i < n; i++) where[maker[i]].push_back(i + 1);
    int q = (int)rides.size();
    vector<array<int, 3>> order(q);
    for (int x = 0; x < q; x++) {
        int a = rides[x][2], b = rides[x][3];
        if (make_pair(where[a].size(), a) > make_pair(where[b].size(), b)) swap(a, b);
        order[x] = {a, b, x};
    }
    sort(order.begin(), order.end());
    vector<int> answers(q), spot, gaps;
    for (int x = 0; x < q; x++) {
        auto [few, many, number] = order[x];
        const vector<int>&small = where[few], &large = where[many];
        if (x == 0 || order[x - 1][0] != few || order[x - 1][1] != many) {
            spot.clear();
            gaps.clear();
            int full = 0, before = 0;
            for (int p : small) {
                int here = int(lower_bound(large.begin(), large.end(), p) - large.begin());  // viz: place
                if (here != before) {
                    full++;
                    before = here;
                }
                spot.push_back(here);
                gaps.push_back(full);
            }
        }
        auto [l, r, a, b] = rides[number];
        int left = int(lower_bound(large.begin(), large.end(), l) - large.begin());
        int right = int(upper_bound(large.begin(), large.end(), r) - large.begin());
        int i = int(lower_bound(small.begin(), small.end(), l) - small.begin());
        int j = int(upper_bound(small.begin(), small.end(), r) - small.begin()) - 1;
        if (i > j) {
            answers[number] = a == many && left < right ? 1 : 0;
            continue;
        }
        bool starts = left < spot[i];
        int runs = 1 + 2 * (gaps[j] - gaps[i]) + starts + (spot[j] < right);
        int first = starts ? many : few;
        answers[number] = first == a ? runs : runs - 1;
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> maker(n);
    for (int& x : maker) cin >> x;
    vector<array<int, 4>> rides(q);
    for (auto& x : rides) cin >> x[0] >> x[1] >> x[2] >> x[3];
    for (int x : signalsChecked(n, maker, rides)) cout << x << '\n';
    return 0;
}
