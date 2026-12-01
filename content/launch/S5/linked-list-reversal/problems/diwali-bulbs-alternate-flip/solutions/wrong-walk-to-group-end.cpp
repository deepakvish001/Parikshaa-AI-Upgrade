#include <bits/stdc++.h>
using namespace std;

// Correct but slow: a flip group is rebuilt by taking its LAST bulb again and again. To find the last bulb
// still in the group it walks from the group's first bulb every time, so one group of size s costs about
// s^2 / 2 steps, and a string with k about n / 2 costs billions of steps.
int flipAlternate(vector<int>& nxt, int head, int k) {
    nxt[0] = head;
    int groupPrev = 0;
    bool flip = true;
    while (nxt[groupPrev] != 0) {
        if (flip) {
            int first = nxt[groupPrev], size = 0, rest = first;
            while (rest != 0 && size < k) {
                rest = nxt[rest];
                size++;
            }
            int tail = groupPrev;  // the flipped bulbs are hung after tail, one by one
            int left = size;       // bulbs of the group not yet moved; they start at first
            int start = first;
            while (left > 0) {
                int p = start;
                for (int step = 1; step < left; step++) p = nxt[p];  // the last bulb not yet moved
                nxt[tail] = p;
                tail = p;
                left--;
            }
            nxt[tail] = rest;
            groupPrev = tail;
        } else {
            int count = 0;
            while (nxt[groupPrev] != 0 && count < k) {
                groupPrev = nxt[groupPrev];
                count++;
            }
        }
        flip = !flip;
    }
    return nxt[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k, head;
        cin >> n >> k >> head;
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = flipAlternate(nxt, head, k);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
