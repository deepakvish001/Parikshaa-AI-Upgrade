#include <bits/stdc++.h>
using namespace std;

struct Student {
    string name;
    int marks;
};

// Wrong: >= moves best on a tie too, so the LAST of the students sharing the top marks wins.
int topperIndex(const vector<Student>& cls) {
    int best = 0;
    for (int i = 1; i < (int)cls.size(); i++)
        if (cls[i].marks >= cls[best].marks) best = i;
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<Student> cls(n);
    for (int i = 0; i < n; i++) cin >> cls[i].name >> cls[i].marks;
    int b = topperIndex(cls);
    cout << cls[b].name << ' ' << cls[b].marks << '\n';
    return 0;
}
