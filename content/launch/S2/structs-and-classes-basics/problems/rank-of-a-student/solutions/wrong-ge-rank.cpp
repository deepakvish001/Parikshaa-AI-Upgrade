#include <bits/stdc++.h>
using namespace std;

struct Student {
    int roll;
    string name;
    int marks;
};

int findRoll(const vector<Student>& cls, int roll) {
    for (int i = 0; i < (int)cls.size(); i++)
        if (cls[i].roll == roll) return i;
    return -1;
}

// Wrong: counts students with marks >= mine (the student counts as well). With no ties it
// gives the right rank, but students with equal marks get different, bigger ranks.
int rankOf(const vector<Student>& cls, int idx) {
    int cnt = 0;
    for (int j = 0; j < (int)cls.size(); j++)
        if (cls[j].marks >= cls[idx].marks) cnt++;
    return cnt;
}

int main() {
    int n;
    cin >> n;
    vector<Student> cls(n);
    for (int i = 0; i < n; i++) cin >> cls[i].roll >> cls[i].name >> cls[i].marks;
    int q;
    cin >> q;
    for (int k = 0; k < q; k++) {
        int roll;
        cin >> roll;
        int at = findRoll(cls, roll);
        if (at == -1) cout << "NOT FOUND\n";
        else cout << cls[at].name << ' ' << rankOf(cls, at) << '\n';
    }
    return 0;
}
