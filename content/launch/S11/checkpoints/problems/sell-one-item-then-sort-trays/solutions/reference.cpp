#include <bits/stdc++.h>
using namespace std;

// price has n prices. Return {trays, position of the sold item}.
pair<int, int> bestSale(int n, const vector<int>& price) {
    const int big = 2000000000;
    vector<int> low(n + 1, big), second(n + 1, big), where(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int value = price[i];
        low[i] = low[i + 1];
        second[i] = second[i + 1];
        where[i] = where[i + 1];
        if (value < low[i]) {
            second[i] = low[i];
            low[i] = value;
            where[i] = i;
        } else if (value < second[i]) {
            second[i] = value;
        }
    }
    vector<int> add(n + 1, 0);
    int top = 0, nextTop = 0, topAt = -1;
    for (int cut = 1; cut < n; cut++) {
        int value = price[cut - 1];
        if (value > top) {
            nextTop = top;
            top = value;
            topAt = cut - 1;
        } else if (value > nextTop) {
            nextTop = value;
        }
        bool whole = top <= low[cut];  // viz: cut
        // sold item on the left of the cut: positions 0 .. cut - 2
        if (whole) {
            add[0]++;
            add[cut - 1]--;
        } else if (nextTop <= low[cut] && topAt < cut - 1 && top > nextTop) {
            add[topAt]++;
            add[topAt + 1]--;
        }
        // sold item on the right of the cut: positions cut .. n - 1
        if (cut < n - 1) {
            if (whole) {
                add[cut]++;
                add[n]--;
            } else if (top <= second[cut] && second[cut] > low[cut]) {
                add[where[cut]]++;
                add[where[cut] + 1]--;
            }
        }
    }
    int best = -1, sold = 0, running = 0;
    for (int i = 0; i < n; i++) {
        running += add[i];
        if (running > best) {
            best = running;
            sold = i + 1;
        }
    }
    return {best + 1, sold};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> price(n);
    for (int& x : price) cin >> x;
    pair<int, int> answer = bestSale(n, price);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
