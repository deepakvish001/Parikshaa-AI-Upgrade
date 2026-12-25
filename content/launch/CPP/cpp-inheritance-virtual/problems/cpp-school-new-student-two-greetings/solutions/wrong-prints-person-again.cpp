#include <iostream>
#include <string>
using namespace std;

class Person {
    string full;

public:
    Person(const string& name) : full(name) { cout << "Person " << full << '\n'; }
    const string& name() const { return full; }
};

class Student : public Person {
public:
    Student(const string& name, int grade) : Person(name) {
        cout << "Person " << name << '\n';
        cout << "Student of class " << grade << '\n';
    }
};

void welcome(const Person& p) { cout << "Welcome " << p.name() << '\n'; }

int main() {
    int q;
    cin >> q;
    while (q--) {
        string name;
        int grade;
        cin >> name >> grade;
        Student s(name, grade);
        welcome(s);
    }
    return 0;
}
