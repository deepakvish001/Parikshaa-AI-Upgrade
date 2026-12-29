#include <bits/stdc++.h>
using namespace std;

class MarkSheet;

struct SheetPrinter {
    virtual ~SheetPrinter() = default;
    virtual string show(const MarkSheet& sheet) const = 0;
};

// The old function. It works, but it has only one form.
string oldMarkSheet(const string& row) {
    istringstream words(row);
    string name, result = "pass";
    words >> name;
    int mark, total = 0, papers = 0;
    while (words >> mark) {
        total += mark;
        papers++;
        if (mark < 33) result = "fail";
    }

    return name + " total " + to_string(total) + " percent " + to_string(total / papers) + " " + result;
}

class MarkSheet {
public:
    MarkSheet(const string& name, const vector<int>& marks) {} // TODO
    string name() const { return ""; }
    int total() const { return 0; }
    int percent() const { return 0; }
    bool passed() const { return false; }
};

class SheetReader {
public:
    MarkSheet read(const string& row) const { return MarkSheet("", {}); }
};

class LongPrinter : public SheetPrinter {
public:
    string show(const MarkSheet& sheet) const override { return ""; }
};

class ShortPrinter : public SheetPrinter {
public:
    string show(const MarkSheet& sheet) const override { return ""; }
};

// ---- The program around your classes. ----
class BoardPrinter : public SheetPrinter {
public:
    string show(const MarkSheet& sheet) const override {
        return to_string(sheet.total()) + " " + sheet.name() + (sheet.passed() ? " pass" : " fail");
    }
};

int main() {
    map<string, shared_ptr<SheetPrinter>> printers;
    printers["long"] = make_shared<LongPrinter>();
    printers["short"] = make_shared<ShortPrinter>();
    printers["board"] = make_shared<BoardPrinter>();
    SheetReader reader;
    vector<MarkSheet> sheets;
    vector<int> marks;
    int q;
    cin >> q;
    while (q--) {
        string name, rest;
        cin >> name;
        getline(cin >> ws, rest);
        if (name == "row") {
            sheets.push_back(reader.read(rest));
        } else if (name == "made") {
            istringstream words(rest);
            string pupil;
            words >> pupil;
            marks.clear();
            int mark;
            while (words >> mark) marks.push_back(mark);
            sheets.push_back(MarkSheet(pupil, marks));
        } else {
            cout << printers[name]->show(sheets[stoi(rest) - 1]) << "\n";
        }
    }
}
