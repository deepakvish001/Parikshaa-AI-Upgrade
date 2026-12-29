#include <bits/stdc++.h>
using namespace std;

struct Document {
    virtual ~Document() = default;
    virtual string title() const = 0;
    virtual int lineCount() const = 0;
};

class Printer {
    int linesPerSheet;
    int sheets = 0;
    string last = "-";

public:
    explicit Printer(int linesPerSheet) : linesPerSheet(linesPerSheet) {}
    int printDocument(const Document& document) {
        int needed = (document.lineCount() + linesPerSheet - 1) / linesPerSheet;
        sheets += needed;
        last = document.title();
        return needed;
    }
    int sheetsUsed() const { return sheets; }
    string lastTitle() const { return last; }
};

// ---- The program around your classes. ----
struct Paper : public Document {
    string name;
    int lines = 0;
    string title() const override { return name; }
    int lineCount() const override { return lines; }
};

int main() {
    int q;
    cin >> q;
    map<string, Paper> papers;
    for (string s : {"a", "b", "c"}) papers[s].name = s;
    map<string, Printer> printers;
    printers.emplace("1", Printer(10));
    printers.emplace("2", Printer(25));
    while (q--) {
        string name, x, y;
        cin >> name >> x;
        if (name == "clear") papers[x].lines = 0;
        else if (name == "used") cout << printers.at(x).sheetsUsed() << "\n";
        else if (name == "last") cout << printers.at(x).lastTitle() << "\n";
        else {
            cin >> y;
            if (name == "write") papers[x].lines += stoi(y);
            else if (name == "rename") papers[x].name = y;
            else cout << printers.at(x).printDocument(papers[y]) << "\n";
        }
    }
}
