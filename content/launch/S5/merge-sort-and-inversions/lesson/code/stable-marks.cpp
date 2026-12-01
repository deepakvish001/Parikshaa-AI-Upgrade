#include <bits/stdc++.h>
using namespace std;

struct Student { string name; int marks; };
vector<Student> tmp;

// Sort by marks only. On a tie, take from the left run: input order is kept.
void sortByMarks(vector<Student>& a, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    sortByMarks(a, lo, mid);
    sortByMarks(a, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) tmp[k++] = (a[i].marks <= a[j].marks) ? a[i++] : a[j++];
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
}

int main() {
    // Already in order of roll number.
    vector<Student> a = {{"Asha", 72}, {"Bilal", 65}, {"Chitra", 72}, {"Dev", 65}, {"Esha", 88}, {"Farhan", 72}};
    tmp.assign(a.size(), Student());
    sortByMarks(a, 0, (int)a.size() - 1);
    for (const Student& s : a) cout << s.marks << " " << s.name << "\n";
    return 0;
}
