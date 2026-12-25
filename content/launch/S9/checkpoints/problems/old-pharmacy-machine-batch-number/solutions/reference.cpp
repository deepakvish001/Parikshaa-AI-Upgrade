#include <bits/stdc++.h>
using namespace std;

static int hidden, wrongAt, asked, allowed;

// Is the batch number at most m? At most one answer for a box is false.
bool ask(int m) {
    if (++asked > allowed) {
        cout << "Too many questions" << endl;
        exit(0);
    }
    bool answer = hidden <= m;
    if (asked == wrongAt) answer = !answer;
    return answer;
}

// Return the batch number, using ask(m).
int findBatch(int n) {
    int low = 1, high = n;
    bool lied = false;
    while (low < high) {
        int mid = low + (high - low) / 2;
        bool first = ask(mid);
        if (!lied) {
            if (ask(mid) != first) {  // viz: twice
                first = ask(mid);
                lied = true;
            }
        }
        if (first) high = mid;  // viz: left
        else low = mid + 1;  // viz: right
    }
    return low;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        int n;
        cin >> n >> hidden >> wrongAt;
        asked = 0;
        int t = 0;
        while ((1LL << t) < n) t++;
        allowed = 2 * t + 1;
        cout << findBatch(n) << '\n';
    }
    return 0;
}
