#include <bits/stdc++.h>
using namespace std;

struct Student {
    string name;
    int marks;
};

int main() {
    int n, p;
    cin >> n >> p;
    vector<Student> cls(n);
    for (int i = 0; i < n; i++) cin >> cls[i].name >> cls[i].marks;
    // Wrong: prints the names and the count, but never prints NONE when nobody passes,
    // so the output is only "0".
    int count = 0;
    for (int i = 0; i < n; i++)
        if (cls[i].marks >= p) {
            cout << cls[i].name << '\n';
            count++;
        }
    cout << count << '\n';
    return 0;
}
