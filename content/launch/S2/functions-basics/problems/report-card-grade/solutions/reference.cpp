#include <bits/stdc++.h>
using namespace std;

// Check from the top band down. Each check needs only the lower edge, because
// a mark that reaches it is already below every band above. >= keeps the edge inside.
char gradeOf(int marks) {
    if (marks >= 90) return 'A';
    if (marks >= 75) return 'B';
    if (marks >= 60) return 'C';
    if (marks >= 40) return 'D';
    return 'F';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int k = 0; k < t; k++) {
        int marks;
        cin >> marks;  // viz: read
        char grade = gradeOf(marks);
        out += grade;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
