#include <bits/stdc++.h>
using namespace std;

int main() {
    int target;    // the target is already read
    int scored;    // the runs scored are already read
    int overs;    // the overs in the match are already read
    int bowled;    // the balls bowled are already read
    cin >> target >> scored >> overs >> bowled;

    int runs = target - scored;  // viz: s1
    int balls = overs * 6 - bowled;  // viz: s2
    cout << "Runs needed: " << runs << '\n';  // viz: s3
    cout << "Balls left: " << balls << '\n';  // viz: s4
    return 0;
}
