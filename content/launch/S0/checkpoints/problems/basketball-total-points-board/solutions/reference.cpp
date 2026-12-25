#include <bits/stdc++.h>
using namespace std;

int main() {
    int near;    // near baskets (2 points each) are already read
    int far;    // far baskets (3 points each) are already read
    int free_throws;    // free throws (1 point each) are already read
    cin >> near >> far >> free_throws;

    int total = 2 * near + 3 * far + free_throws;  // viz: s1
    cout << "Points: " << total << '\n';  // viz: s2
    return 0;
}
