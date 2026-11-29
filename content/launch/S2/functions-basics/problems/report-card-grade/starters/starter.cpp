#include <bits/stdc++.h>
using namespace std;

// Return the grade letter for these marks: 'A', 'B', 'C', 'D' or 'F'.
char gradeOf(int marks) {
    // TODO: your code here
    return '?';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int marks;
        cin >> marks;
        out += gradeOf(marks);
        out += '\n';
    }
    cout << out;
    return 0;
}
