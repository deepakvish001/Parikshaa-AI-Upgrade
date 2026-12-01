#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                            // viz: read
    int low = 0;
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;                        // viz: get
        if (i == 1 || x < low) {         // invariant: low is the smallest of the first i values
            low = x;
        }
        cout << low << "\n";             // viz: show
    }
    return 0;
}
