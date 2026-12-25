#include <iostream>
using namespace std;

template <class... Ts>
long long totalRuns(Ts... scores) {
    int sum = 0;
    ((sum = static_cast<int>(sum + scores)), ...);
    return sum;
}

template <class... Ts>
int bigScores(Ts... scores) {
    return (0 + ... + (scores >= 50 ? 1 : 0));
}

template <class... Ts>
long long report(Ts... scores) {
    long long total = totalRuns(scores...);
    cout << total << ' ' << bigScores(scores...) << '\n';
    return total;
}

int main() {
    int q;
    cin >> q;
    long long season = 0;
    while (q--) {
        int k;
        cin >> k;
        long long v[6] = {0, 0, 0, 0, 0, 0};
        for (int i = 0; i < k; i++) cin >> v[i];
        int a = static_cast<int>(v[0]), c = static_cast<int>(v[2]), e = static_cast<int>(v[4]);
        long long b = v[1], d = v[3], f = v[5];
        switch (k) {
            case 0: season += report(); break;
            case 1: season += report(a); break;
            case 2: season += report(a, b); break;
            case 3: season += report(a, b, c); break;
            case 4: season += report(a, b, c, d); break;
            case 5: season += report(a, b, c, d, e); break;
            default: season += report(a, b, c, d, e, f); break;
        }
    }
    cout << "SEASON " << season << '\n';
    return 0;
}
