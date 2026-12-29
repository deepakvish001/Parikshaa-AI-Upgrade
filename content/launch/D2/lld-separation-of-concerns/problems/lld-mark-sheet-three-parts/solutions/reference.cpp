#include <bits/stdc++.h>
using namespace std;

class MarkSheet;

struct SheetPrinter {
    virtual ~SheetPrinter() = default;
    virtual string show(const MarkSheet& sheet) const = 0;
};

class MarkSheet {
    static constexpr int PASS_MARK = 33;
    string pupil;
    vector<int> marks;

public:
    MarkSheet(const string& name, const vector<int>& marks) : pupil(name), marks(marks) {}
    string name() const { return pupil; }
    int total() const { return accumulate(marks.begin(), marks.end(), 0); }
    int percent() const { return total() / (int)marks.size(); }
    bool passed() const { return *min_element(marks.begin(), marks.end()) >= PASS_MARK; }
};

class SheetReader {
public:
    MarkSheet read(const string& row) const {
        istringstream words(row);
        string name;
        words >> name;
        vector<int> marks;
        int mark;
        while (words >> mark) marks.push_back(mark);
        return MarkSheet(name, marks);
    }
};

string resultWord(const MarkSheet& sheet) { return sheet.passed() ? "pass" : "fail"; }

class LongPrinter : public SheetPrinter {
public:
    string show(const MarkSheet& sheet) const override {
        return sheet.name() + " total " + to_string(sheet.total()) + " percent " + to_string(sheet.percent()) + " " +
               resultWord(sheet);
    }
};

class ShortPrinter : public SheetPrinter {
public:
    string show(const MarkSheet& sheet) const override {
        return sheet.name() + " " + to_string(sheet.percent()) + "% " + resultWord(sheet);
    }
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
