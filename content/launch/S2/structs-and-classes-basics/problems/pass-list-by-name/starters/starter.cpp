#include <bits/stdc++.h>
using namespace std;

struct Student {
    string name;
    int marks;
};

// Return the index of every student whose marks are at least p, in input order.
vector<int> passIndexes(const vector<Student>& cls, int p) {
    vector<int> idx;
    // TODO: your code here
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
