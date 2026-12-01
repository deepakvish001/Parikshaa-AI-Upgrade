#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;                   // viz: read
    string grade;
    if (m >= 90) {              // viz: top
        grade = "A";            // viz: pick
    } else if (m >= 75) {
        grade = "B";
    } else if (m >= 60) {
        grade = "C";
    } else if (m >= 33) {
        grade = "D";
    } else {
        grade = "F";
    }
    cout << grade << "\n";      // viz: print
    return 0;
}
