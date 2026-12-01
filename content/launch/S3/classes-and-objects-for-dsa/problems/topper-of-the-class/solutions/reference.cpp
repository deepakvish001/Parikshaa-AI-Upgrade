#include <bits/stdc++.h>
using namespace std;

// One line of the register. beats() is strict, so on a tie the earlier student stays the topper.
struct Student {
    string name;
    int marks;

    bool beats(const Student& other) const { return marks > other.marks; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    Student best;
    cin >> best.name >> best.marks;                  // viz: first
    for (int i = 1; i < n; i++) {
        string name;
        int marks;
        cin >> name >> marks;
        Student s{name, marks};                      // viz: read
        if (s.beats(best)) {
            best = s;                                // viz: take
        }
    }
    // best = s copied the whole struct (name and marks), so best stays valid after s is gone.
    string out = best.name + '\n';                   // viz: answer
    cout << out;
    return 0;
}
