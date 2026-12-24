#include <bits/stdc++.h>
using namespace std;

struct Patient {
    long long t, d;
    int b;
};

int mostWalkIns(vector<Patient> patients) {
    sort(patients.begin(), patients.end(), [](const Patient& x, const Patient& y) { return x.d < y.d; });
    long long used = 0;
    priority_queue<long long> walk;
    for (const Patient& p : patients) {
        long long total = used + p.t;  // viz: add
        used = total;
        if (p.b == 0) walk.push(p.t);
        while (used > p.d && !walk.empty()) {
            used -= walk.top();
            walk.pop();
        }
        if (used > p.d) return -1;  // viz: seen
    }
    return walk.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Patient> patients(n);
    for (auto& p : patients) cin >> p.t >> p.d >> p.b;
    cout << mostWalkIns(patients) << '\n';
    return 0;
}
