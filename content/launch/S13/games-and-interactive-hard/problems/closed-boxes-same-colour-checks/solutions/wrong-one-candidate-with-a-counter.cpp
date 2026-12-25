#include <bits/stdc++.h>
using namespace std;

string hidden_;
int limit_ = 0, asked_ = 0;

bool ask(int i, int j) {
    if (++asked_ > limit_) {
        cout << "Too many questions\n";
        cout.flush();
        exit(0);
    }
    return hidden_[i - 1] == hidden_[j - 1];
}

// Return a box of the more frequent colour, or 0. Use ask(i, j) at most q times.
int majorityBox(int n, int q) {
    int candidate = 0, lead = 0;
    for (int box = 1; box <= n; box++) {
        if (lead > n - box + 1) break;
        if (lead == 0) {
            candidate = box;
            lead = 1;
        } else if (ask(candidate, box)) lead++;
        else lead--;
    }
    return lead > 0 ? candidate : 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n >> limit_ >> hidden_;
    cout << majorityBox(n, limit_) << '\n';
    return 0;
}
