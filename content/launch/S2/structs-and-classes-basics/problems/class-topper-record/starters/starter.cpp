#include <bits/stdc++.h>
using namespace std;

struct Student {
    string name;
    int marks;
};

// Return the index of the student with the highest marks.
// On a tie, return the index of the first such student.
int topperIndex(const vector<Student>& cls) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Student> cls(n);
    for (int i = 0; i < n; i++) cin >> cls[i].name >> cls[i].marks;
    int b = topperIndex(cls);
    cout << cls[b].name << ' ' << cls[b].marks << '\n';
    return 0;
}
