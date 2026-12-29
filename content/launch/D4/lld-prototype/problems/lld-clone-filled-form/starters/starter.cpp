#include <bits/stdc++.h>
using namespace std;

struct Office {
    virtual ~Office() = default;
    virtual string addressOf(const string& school) = 0;
};

class Form {
public:
    Form(Office& office, const string& school) {} // TODO
    void setName(const string& name) {}
    void setGrade(int grade) {}
    string text() const { return ""; }
    shared_ptr<Form> clone() const { return nullptr; }
};

// ---- The program around your classes. ----
struct CityOffice : public Office {
    map<string, string> places;
    int calls = 0;
    string addressOf(const string& school) override {
        calls++;
        return places.count(school) ? places[school] : "main-road";
    }
};

int main() {
    int q;
    cin >> q;
    CityOffice office;
    vector<shared_ptr<Form>> forms;
    while (q--) {
        string command, a, b;
        cin >> command;
        if (command == "asked") { cout << office.calls << "\n"; continue; }
        cin >> a;
        if (command == "fill") { forms.push_back(make_shared<Form>(office, a)); continue; }
        if (command == "move") { cin >> b; office.places[a] = b; continue; }
        if (command == "name" || command == "grade") cin >> b;
        shared_ptr<Form> form = forms[stoi(a) - 1];
        if (!form) { cout << "no form\n"; if (command == "clone") forms.push_back(form); }
        else if (command == "clone") forms.push_back(form->clone());
        else if (command == "name") form->setName(b);
        else if (command == "grade") form->setGrade(stoi(b));
        else cout << form->text() << "\n";
    }
}
