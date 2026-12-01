#include <bits/stdc++.h>
using namespace std;

// Wrong: walks the pieces between cut points and throws an offer away only when r < a (the piece start).
// An offer with r == a has already ended, but it stays at the top of the heap and its cheap rate is used
// for a piece it does not cover.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int length, n;
        cin >> length >> n;
        vector<array<int, 3>> offers(n);
        vector<int> cuts = {0, length};
        for (auto& o : offers) {
            cin >> o[0] >> o[1] >> o[2];
            cuts.push_back(o[0]);
            cuts.push_back(o[1]);
        }
        sort(offers.begin(), offers.end());
        sort(cuts.begin(), cuts.end());
        cuts.erase(unique(cuts.begin(), cuts.end()), cuts.end());
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
        size_t i = 0;
        long long total = 0;
        for (size_t k = 0; k + 1 < cuts.size(); k++) {
            int a = cuts[k], b = cuts[k + 1];
            while (i < offers.size() && offers[i][0] <= a) {
                heap.push({offers[i][2], offers[i][1]});
                i++;
            }
            while (!heap.empty() && heap.top().second < a) heap.pop();
            if (heap.empty()) {
                total = -1;
                break;
            }
            total += (long long)heap.top().first * (b - a);
        }
        cout << total << "\n";
    }
    return 0;
}
