#include <bits/stdc++.h>
using namespace std;

// Wrong: adds the overs and the balls separately and never carries 6 balls into an over,
// so 0.5 + 0.5 prints "0.10".
int main() {
    int k;
    cin >> k;
    long long sumOvers = 0, sumBalls = 0;
    for (int i = 0; i < k; i++) {
        long long o, b;
        cin >> o >> b;
        sumOvers += o;
        sumBalls += b;
    }
    cout << sumOvers << "." << sumBalls << '\n';
    return 0;
}
