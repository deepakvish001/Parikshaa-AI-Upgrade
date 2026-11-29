#include <bits/stdc++.h>
using namespace std;

// One record: everything about one student, under one name.
struct Student {
    string name;
    int marks;
};

int main() {
    Student a;            // an object of type Student
    a.name = "Riya";      // write a field with the dot
    a.marks = 87;
    Student b = {"Kabir", 92};   // fill both fields at once, in order
    cout << a.name << ' ' << a.marks << '\n';
    cout << b.name << ' ' << b.marks << '\n';
    b.marks += 3;         // fields are normal variables
    cout << b.name << " now has " << b.marks << '\n';
    return 0;
}
