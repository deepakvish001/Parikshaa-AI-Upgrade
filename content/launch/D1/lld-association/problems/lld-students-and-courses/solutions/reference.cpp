#include <bits/stdc++.h>
using namespace std;

class Course;

class Student {
    string label;
    vector<Course*> links;

public:
    explicit Student(const string& name) : label(name) {}
    string name() const { return label; }
    bool enrol(Course* course);
    bool drop(Course* course);
    vector<Course*> courses() const { return links; }
};

class Course {
    string label;
    vector<Student*> links;

public:
    explicit Course(const string& name) : label(name) {}
    string name() const { return label; }
    bool enrol(Student* student);
    bool drop(Student* student);
    vector<Student*> students() const { return links; }
};

bool Student::enrol(Course* course) {
    if (find(links.begin(), links.end(), course) != links.end()) return false;
    links.push_back(course);
    course->enrol(this);
    return true;
}

bool Student::drop(Course* course) {
    auto it = find(links.begin(), links.end(), course);
    if (it == links.end()) return false;
    links.erase(it);
    course->drop(this);
    return true;
}

bool Course::enrol(Student* student) {
    if (find(links.begin(), links.end(), student) != links.end()) return false;
    links.push_back(student);
    student->enrol(this);
    return true;
}

bool Course::drop(Student* student) {
    auto it = find(links.begin(), links.end(), student);
    if (it == links.end()) return false;
    links.erase(it);
    student->drop(this);
    return true;
}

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
