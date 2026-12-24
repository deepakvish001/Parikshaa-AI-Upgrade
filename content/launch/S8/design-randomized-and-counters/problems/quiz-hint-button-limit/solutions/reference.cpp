#include <bits/stdc++.h>
using namespace std;

class HintLimit {
    int k, window;
    unordered_map<int, deque<int>> given;

public:
    HintLimit(int k, int window) : k(k), window(window) {}
    int tap(int player, int t) {
        deque<int>& times = given[player];
        while (!times.empty() && times.front() <= t - window) times.pop_front();
        int ok = 0;
        if ((int)times.size() < k) {
            times.push_back(t);
            ok = 1;
        }
        return ok;  // viz: tap
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, window, q;
    cin >> k >> window >> q;
    HintLimit limit(k, window);
    while (q--) {
        int player, t;
        cin >> player >> t;
        cout << limit.tap(player, t) << '\n';
    }
    return 0;
}
