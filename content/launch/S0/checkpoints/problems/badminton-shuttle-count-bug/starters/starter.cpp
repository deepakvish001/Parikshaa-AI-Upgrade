#include <bits/stdc++.h>
using namespace std;

int main() {
    int tubes;    // the number of tubes is already read
    int each;    // the shuttles in one tube are already read
    int loose;    // the loose shuttles are already read
    cin >> tubes >> each >> loose;

    // this runs, but gives a Wrong Answer: find and fix the bug
    int total = tubes + each + loose;
    cout << "Shuttles: " << total << '\n';
    return 0;
}
