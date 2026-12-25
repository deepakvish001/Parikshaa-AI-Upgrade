#include <bits/stdc++.h>
using namespace std;

// n is a string of digits. Return the largest number not above n with digits that never fall.
string risingTicket(string n) {
    int length = n.size(), cut = length;
    for (int i = length - 1; i > 0; i--) {
        if (n[i - 1] > n[i]) {  // viz: check
            n[i - 1]--;
            cut = i;
        }
    }
    for (int i = cut; i < length; i++) n[i] = '9';
    return n.substr(n.find_first_not_of('0'));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string n;
        cin >> n;
        cout << risingTicket(n) << '\n';
    }
    return 0;
}
