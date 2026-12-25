#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student {
    string name;
    int marks;
};

void arrange(vector<Student>& list) {
    // TODO: your code here
}

int main() {
    int n;
    cin >> n;
    vector<Student> list(n);
    for (auto& s : list) cin >> s.name >> s.marks;
    arrange(list);
    for (const auto& s : list) cout << s.name << ' ' << s.marks << '\n';
    return 0;
}
