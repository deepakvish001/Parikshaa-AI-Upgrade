#include <bits/stdc++.h>
using namespace std;

// t[0..n-1] are the readings. Return {number of episodes, longest episode}.
pair<int, int> watchAlarm(int n, int high, int low, const vector<int>& t) {
    bool on = false;
    int run = 0, episodes = 0, longest = 0;
    for (int x : t) {
        if (!on && x >= high) {
            on = true;
            episodes++;
        } else if (on && x <= low) {
            on = false;
            if (run > longest) longest = run;
        }
        run = on ? run + 1 : 0;  // viz: read
    }
    return {episodes, longest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, high, low;
    cin >> n >> high >> low;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    auto [episodes, longest] = watchAlarm(n, high, low, t);
    cout << episodes << ' ' << longest << '\n';
    return 0;
}
