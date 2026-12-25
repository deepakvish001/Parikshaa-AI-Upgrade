#include <bits/stdc++.h>
using namespace std;

// Return the largest total pay divided by total minutes.
double bestRate(const vector<int>& pay, const vector<int>& minutes, int hop) {
    int n = pay.size();
    double low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        high = max(high, (double)pay[i] / minutes[i]);  // viz: depot
    }
    vector<double> total(n);
    vector<int> window(n);
    for (int it = 0; it < 50; it++) {
        double rate = (low + high) / 2;
        total[0] = pay[0] - rate * minutes[0];
        int head = 0, tail = 1;
        window[0] = 0;
        for (int i = 1; i < n; i++) {
            if (window[head] < i - hop) head++;
            total[i] = total[window[head]] + pay[i] - rate * minutes[i];
            while (tail > head && total[window[tail - 1]] <= total[i]) tail--;
            window[tail++] = i;
        }
        if (total[n - 1] >= 0) low = rate;
        else high = rate;
    }
    return low;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, hop;
    cin >> n >> hop;
    vector<int> pay(n), minutes(n);
    for (int& p : pay) cin >> p;
    for (int& t : minutes) cin >> t;
    printf("%.9f\n", bestRate(pay, minutes, hop));
    return 0;
}
