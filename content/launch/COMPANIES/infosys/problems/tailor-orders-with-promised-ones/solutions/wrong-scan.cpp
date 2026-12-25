#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> d(n), D(n), m(n), order(n);
    for (int i = 0; i < n; i++) {
        cin >> d[i] >> D[i] >> m[i];
        order[i] = i;
    }
    sort(order.begin(), order.end(), [&](int a, int b) { return D[a] < D[b]; });
    vector<int> taken; // every accepted order, promised or not
    long long time = 0;
    for (int i : order) {
        time += d[i];
        taken.push_back(i);
        while (time > D[i]) {
            int best = -1;
            for (int k = 0; k < (int)taken.size(); k++) {
                int j = taken[k];
                if (!m[j] && (best < 0 || d[j] > d[taken[best]])) best = k;
            }
            if (best < 0) {
                cout << -1 << endl;
                return 0;
            }
            time -= d[taken[best]];
            taken.erase(taken.begin() + best);
        }
    }
    cout << taken.size() << " " << time << endl;
    return 0;
}
