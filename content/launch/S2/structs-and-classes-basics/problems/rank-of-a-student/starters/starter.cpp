#include <bits/stdc++.h>
using namespace std;

struct Student {
    int roll;
    string name;
    int marks;
};

// Return the index of the student with this roll number.
// Return -1 if no student has this roll number.
int findRoll(const vector<Student>& cls, int roll) {
    // TODO: your code here
    return -1;
}

// Return the rank of cls[idx]: 1 + the number of students with strictly more marks.
int rankOf(const vector<Student>& cls, int idx) {
    // TODO: your code here
    return 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Student> cls(n);
    for (int i = 0; i < n; i++) cin >> cls[i].roll >> cls[i].name >> cls[i].marks;
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        int roll;
        cin >> roll;
        int at = findRoll(cls, roll);
        if (at == -1) out += "NOT FOUND\n";
        else out += cls[at].name + " " + to_string(rankOf(cls, at)) + "\n";
    }
    cout << out;
    return 0;
}
