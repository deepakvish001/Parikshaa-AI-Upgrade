#include <bits/stdc++.h>
using namespace std;

// One block of 8 berths, box 0 to box 7. PARTNER[p] is the box that faces box p.
const string TYPES[8] = {"LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"};
const int PARTNER[8] = {3, 4, 5, 0, 1, 2, 7, 6};

// Return the type of berth b (1..72), for example "LB".
string berthType(int b) {
    // TODO: your code here
    return "LB";
}

// Return the number of the berth that faces berth b, in the same block of 8.
int facingBerth(int b) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> berths(q);
    for (int i = 0; i < q; i++) cin >> berths[i];
    string out;
    for (int i = 0; i < q; i++) {
        out += berthType(berths[i]) + " " + to_string(facingBerth(berths[i])) + "\n";
    }
    cout << out;
    return 0;
}
