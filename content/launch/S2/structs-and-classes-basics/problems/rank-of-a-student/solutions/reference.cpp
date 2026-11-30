#include <bits/stdc++.h>
using namespace std;

struct Student {
    int roll;
    string name;
    int marks;
};

// Index of the student with this roll number, or -1 if there is none.
int findRoll(const vector<Student>& cls, int roll) {
    int at = -1;
    for (int i = 0; i < (int)cls.size(); i++) {
        if (cls[i].roll == roll) {
            at = i;  // viz: found
            break;
        }
    }
    return at;
}

// 1 + the number of students with strictly more marks. Equal marks share a rank.
int rankOf(const vector<Student>& cls, int idx) {
    int mine = cls[idx].marks;
    int more = 0;
    for (int j = 0; j < (int)cls.size(); j++) {
        if (cls[j].marks > mine) {
            more++;  // viz: more
        }
    }
    return more + 1;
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
        string line;
        if (at == -1) line = "NOT FOUND";
        else line = cls[at].name + " " + to_string(rankOf(cls, at));
        out += line + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
