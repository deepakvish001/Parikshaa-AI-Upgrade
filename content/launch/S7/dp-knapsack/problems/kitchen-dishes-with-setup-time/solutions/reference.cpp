#include <bits/stdc++.h>
using namespace std;

int bestEarning(int n, int M, const vector<int>& setup, const vector<int>& cook, const vector<int>& pay) {
    vector<int> best(M + 1, 0);
    for (int i = 0; i < n; i++) {
        int s = setup[i], t = cook[i];
        vector<int> use(M + 1, -1);
        for (int time = t; time <= M; time++) {
            int top = use[time - t];
            if (time >= s + t && best[time - s - t] > top) top = best[time - s - t];
            if (top >= 0) use[time] = top + pay[i];
        }
        for (int time = 0; time <= M; time++) if (use[time] > best[time]) best[time] = use[time];  // viz: dish
    }
    return best[M];
}

int main() {
    int n, M;
    cin >> n >> M;
    vector<int> setup(n), cook(n), pay(n);
    for (int i = 0; i < n; i++) cin >> setup[i] >> cook[i] >> pay[i];
    cout << bestEarning(n, M, setup, cook, pay) << '\n';
    return 0;
}
