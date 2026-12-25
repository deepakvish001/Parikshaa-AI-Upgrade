#include <bits/stdc++.h>
using namespace std;

int main() {
    int tubes;    // the number of tubes is already read
    int each;    // the shuttles in one tube are already read
    int loose;    // the loose shuttles are already read
    cin >> tubes >> each >> loose;

    int total = tubes * each + loose;  // viz: s1
    cout << "Shuttles: " << total << '\n';  // viz: s2
    return 0;
}
