#include <bits/stdc++.h>
using namespace std;

// Return the time each person leaves the counter, in queue order.
vector<long long> finishTimes(const vector<long long>& arrive, long long s) {
    int n = arrive.size();
    vector<long long> finish(n);
    // TODO: your code here
    return finish;
}

// Return the longest time anyone stood in the queue before being served.
long long longestWait(const vector<long long>& arrive, const vector<long long>& finish, long long s) {
    // TODO: your code here
    return 0;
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
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(finish[i]);
    }
    out += '\n';
    out += to_string(longestWait(arrive, finish, s));
    out += '\n';
    cout << out;
    return 0;
}
