#include <bits/stdc++.h>
using namespace std;

struct Student {
    string name;
    int marks;
};

int main() {
    int n;
    cin >> n;
    vector<Student> cls(n);
    for (int i = 0; i < n; i++) cin >> cls[i].name >> cls[i].marks;
    // The topper: keep the index of the best record. On a tie, the first one stays.
    int best = 0;
    for (int i = 1; i < n; i++)
        if (cls[i].marks > cls[best].marks) best = i;
    cout << "topper " << cls[best].name << ' ' << cls[best].marks << '\n';
    // Everyone who passed (at least 40), in input order.
    for (int i = 0; i < n; i++)
        if (cls[i].marks >= 40) cout << cls[i].name << '\n';
    return 0;
}
