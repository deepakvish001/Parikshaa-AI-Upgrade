#include <bits/stdc++.h>
using namespace std;

struct Student {
    string name;
    int marks;
};

// The indexes of every student with marks >= p, in input order.
vector<int> passIndexes(const vector<Student>& cls, int p) {
    vector<int> idx;
    for (int i = 0; i < (int)cls.size(); i++) {
        int cur = cls[i].marks;
        if (cur >= p) {  // viz: check
            idx.push_back(i);  // viz: take
        }
    }
    return idx;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p;
    cin >> n >> p;
    vector<Student> cls(n);
    for (int i = 0; i < n; i++) cin >> cls[i].name >> cls[i].marks;
    vector<int> idx = passIndexes(cls, p);
    string out;
    for (int i : idx) out += cls[i].name + '\n';
    if (idx.empty()) out += "NONE\n";
    out += to_string(idx.size()) + '\n';
    cout << out;
    return 0;
}
