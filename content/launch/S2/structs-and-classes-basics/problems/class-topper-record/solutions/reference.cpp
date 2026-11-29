#include <bits/stdc++.h>
using namespace std;

struct Student {
    string name;
    int marks;
};

// Keep the index of the best record. Strict > keeps the first one on a tie.
int topperIndex(const vector<Student>& cls) {
    int best = 0;
    for (int i = 1; i < (int)cls.size(); i++) {
        int cur = cls[i].marks;
        int bestMarks = cls[best].marks;
        if (cur > bestMarks) {  // viz: check
            best = i;  // viz: move
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Student> cls(n);
    for (int i = 0; i < n; i++) cin >> cls[i].name >> cls[i].marks;
    int b = topperIndex(cls);
    cout << cls[b].name << ' ' << cls[b].marks << '\n';  // viz: print
    return 0;
}
