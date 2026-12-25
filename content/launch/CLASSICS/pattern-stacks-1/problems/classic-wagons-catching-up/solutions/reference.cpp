#include <bits/stdc++.h>
using namespace std;

// Return the coupling time of every wagon, -1 if never.
vector<double> couplingTimes(const vector<int>& pos, const vector<int>& speed) {
    int n = pos.size();
    vector<double> ans(n, -1);
    vector<int> st;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty()) {
            int j = st.back();
            if (speed[i] > speed[j]) {
                double t = double(pos[j] - pos[i]) / (speed[i] - speed[j]);
                if (ans[j] < 0 || t < ans[j]) {
                    ans[i] = t;  // viz: meet
                    break;
                }
            }
            st.pop_back();  // viz: drop
        }
        st.push_back(i);  // viz: push
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> pos(n), speed(n);
    for (int i = 0; i < n; i++) cin >> pos[i] >> speed[i];
    vector<double> times = couplingTimes(pos, speed);
    for (int i = 0; i < n; i++) {
        if (i) cout << ' ';
        if (times[i] < 0) cout << -1;
        else {
            long long micro = (long long)(times[i] * 1e6 + 0.5);
            string tail = to_string(1000000 + micro % 1000000);
            cout << micro / 1000000 << '.' << tail.substr(1);
        }
    }
    cout << '\n';
    return 0;
}
