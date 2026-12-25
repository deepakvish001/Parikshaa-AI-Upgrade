#include <bits/stdc++.h>
using namespace std;

// Return the monitor on duty on each day, 0 on a Sunday.
vector<long long> dutyStudents(long long n, long long w, const vector<long long>& days) {
    vector<long long> result;
    for (long long day : days) {
        long long sundays = (day + w - 1) / 7;
        long long monitor = 0;
        if ((day + w - 1) % 7 != 0) monitor = (day - sundays - 1) % n + 1;
        result.push_back(monitor);  // viz: day
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, w;
    int q;
    cin >> n >> w >> q;
    vector<long long> days(q);
    for (auto& d : days) cin >> d;
    for (long long x : dutyStudents(n, w, days)) cout << x << ' ';
    cout << '\n';
    return 0;
}
