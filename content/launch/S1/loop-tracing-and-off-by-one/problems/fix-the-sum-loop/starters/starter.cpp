#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;   // n is already read

    // this runs, but gives a Wrong Answer: it has an off-by-one bug and a type bug. Fix both.
    int total = 0;
    for (int i = 1; i < n; i++) {
        total += i;
    }
    cout << total << "\n";

    return 0;
}
