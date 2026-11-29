#include <bits/stdc++.h>
using namespace std;

// Wrong: checks the bands from the bottom up with only lower edges,
// so "marks >= 40" catches every mark from 40 to 100 and they all get D.
char gradeOf(int marks) {
    if (marks < 40) return 'F';
    if (marks >= 40) return 'D';
    if (marks >= 60) return 'C';
    if (marks >= 75) return 'B';
    return 'A';
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int marks;
        cin >> marks;
        cout << gradeOf(marks) << '\n';
    }
    return 0;
}
