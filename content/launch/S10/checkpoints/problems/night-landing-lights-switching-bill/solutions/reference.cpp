#include <bits/stdc++.h>
using namespace std;

// times: "HH:MM" strings. Return the smallest bill.
long long cheapestNight(const vector<string>& times, int d, int w) {
    vector<int> starts;
    for (const string& text : times) {
        starts.push_back((stoi(text.substr(0, 2)) + 6) % 24 * 60 + stoi(text.substr(3)));  // viz: turn
    }
    sort(starts.begin(), starts.end());
    long long bill = (long long)w + d;
    for (size_t i = 1; i < starts.size(); i++) {
        int step = starts[i] - starts[i - 1];
        bill += min(step, d) + min(max(step - d, 0), w);  // viz: gap
    }
    return bill;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d, w;
    cin >> n >> d >> w;
    vector<string> times(n);
    for (auto& t : times) cin >> t;
    cout << cheapestNight(times, d, w) << '\n';
    return 0;
}
