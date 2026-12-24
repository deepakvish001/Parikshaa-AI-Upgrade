#include <bits/stdc++.h>
using namespace std;

int countTimetables(int n) {
    const long long MOD = 1000000007;
    long long soft[3] = {1, 0, 0}, hard[3] = {0, 0, 0};
    for (int day = 0; day < n; day++) {
        long long newSoft[3], newHard[3];
        for (int k = 0; k < 3; k++) {
            newSoft[k] = 2 * (soft[k] + hard[k]) % MOD;
            newHard[k] = soft[(k + 2) % 3];
        }
        for (int k = 0; k < 3; k++) soft[k] = newSoft[k], hard[k] = newHard[k];  // viz: day
    }
    return (soft[0] + hard[0] + soft[1] + hard[1] + soft[2] + hard[2]) % MOD;
}

int main() {
    int n;
    cin >> n;
    cout << countTimetables(n) << '\n';
    return 0;
}
