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
    stable_sort(list.begin(), list.end(), [](const Student& a, const Student& b) {
        return a.marks > b.marks;
    });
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
