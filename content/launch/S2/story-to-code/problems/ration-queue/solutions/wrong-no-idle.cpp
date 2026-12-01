#include <bits/stdc++.h>
using namespace std;

// Wrong: after the first person, everyone starts exactly when the previous person
// finishes. If the counter was idle and the next person came later, they start
// before they even arrive.
vector<long long> finishTimes(const vector<long long>& arrive, long long s) {
    int n = arrive.size();
    vector<long long> finish(n);
    finish[0] = arrive[0] + s;
    for (int i = 1; i < n; i++) finish[i] = finish[i - 1] + s;
    return finish;
}

long long longestWait(const vector<long long>& arrive, const vector<long long>& finish, long long s) {
    long long best = 0;
    for (int i = 0; i < (int)arrive.size(); i++) best = max(best, finish[i] - arrive[i] - s);
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    cin >> n >> s;
    vector<long long> arrive(n);
    for (int i = 0; i < n; i++) cin >> arrive[i];
    vector<long long> finish = finishTimes(arrive, s);
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << finish[i];
    }
    cout << '\n' << longestWait(arrive, finish, s) << '\n';
    return 0;
}
