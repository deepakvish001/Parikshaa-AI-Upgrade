#include <bits/stdc++.h>
using namespace std;

// vector<int>& : the function works on the caller's vector, no copy.
void addBonus(vector<int>& marks, int bonus) {
    for (int i = 0; i < (int)marks.size(); i++) marks[i] += bonus;
}

// const vector<int>& : no copy, and the function promises not to change it.
long long total(const vector<int>& marks) {
    long long s = 0;
    for (int x : marks) s += x;
    return s;
}

// vector<int> (no &) : a full copy. Changes stay inside.
void addBonusToCopy(vector<int> marks, int bonus) {
    for (int i = 0; i < (int)marks.size(); i++) marks[i] += bonus;
}

int main() {
    vector<int> marks = {50, 60, 70};
    addBonusToCopy(marks, 100);
    cout << "after copy: " << marks[0] << ' ' << marks[1] << ' ' << marks[2] << '\n';
    addBonus(marks, 5);
    cout << "after &: " << marks[0] << ' ' << marks[1] << ' ' << marks[2] << '\n';
    cout << "total " << total(marks) << '\n';
    return 0;
}
