#include <bits/stdc++.h>
using namespace std;

class Course;

class Student {
public:
    explicit Student(const string& name) {} // TODO
    string name() const { return ""; }
    bool enrol(Course* course) { return false; }
    bool drop(Course* course) { return false; }
    vector<Course*> courses() const { return {}; }
};

class Course {
public:
    explicit Course(const string& name) {}
    string name() const { return ""; }
    bool enrol(Student* student) { return false; }
    bool drop(Student* student) { return false; }
    vector<Student*> students() const { return {}; }
};

// ---- The program around your classes. ----
void show(bool answer) { cout << (answer ? "yes" : "no") << "\n"; }

template <class T>
void show(const vector<T*>& list) {
    if (list.empty()) cout << "-";
    for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i]->name();
    cout << "\n";
}

int main() {
    map<string, Student> students;
    map<string, Course> courses;
    auto student = [&](const string& name) { return &students.try_emplace(name, name).first->second; };
    auto course = [&](const string& name) { return &courses.try_emplace(name, name).first->second; };
    int q;
    cin >> q;
    while (q--) {
        string what, a, b;
        cin >> what >> a;
        if (what == "courses") { show(student(a)->courses()); continue; }
        if (what == "students") { show(course(a)->students()); continue; }
        cin >> b;
        if (what == "enrol") show(student(a)->enrol(course(b)));
        else if (what == "admit") show(course(a)->enrol(student(b)));
        else if (what == "drop") show(student(a)->drop(course(b)));
        else if (what == "remove") show(course(a)->drop(student(b)));
        else {
            student(a)->courses().clear();
            course(b)->students().clear();
        }
    }
}
