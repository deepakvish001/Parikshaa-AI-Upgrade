#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    cin >> n;   // the number of students is already read

    // this runs, but gives a Wrong Answer: there are 2 bugs, find and fix both
    int total = 0;
    for (int i = 1; i < n; i++) {
        int mark;
        cin >> mark;
        total += mark;
    }
    double average = total / n;
    cout << fixed << setprecision(2) << average << "\n";

    return 0;
}
