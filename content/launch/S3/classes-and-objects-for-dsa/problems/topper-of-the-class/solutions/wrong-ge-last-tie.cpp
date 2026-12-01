#include <bits/stdc++.h>
using namespace std;

// Bug: >= also replaces on a tie, so the LAST student with the top mark wins.
struct Student {
    string name;
    int marks;
};

int main() {
    int n;
    cin >> n;
    Student best;
    cin >> best.name >> best.marks;
    for (int i = 1; i < n; i++) {
        Student s;
        cin >> s.name >> s.marks;
        if (s.marks >= best.marks) best = s;
    }
    cout << best.name << "\n";
    return 0;
}
