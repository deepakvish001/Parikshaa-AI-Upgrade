#include <bits/stdc++.h>
using namespace std;

class Document {
public:
    bool addSection(const string& name, const string& under) { return false; } // TODO
    bool addParagraph(const string& name, const string& under) { return false; }
    bool move(const string& name, const string& under, int place) { return false; }
    bool remove(const string& name) { return false; }
    string numberOf(const string& name) const { return ""; }
    vector<string> outline() const { return {}; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, Document> docs;
    Document* doc = &docs["main"];
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "outline") {
            string text;
            for (const string& x : doc->outline()) text += (text.empty() ? "" : " ") + x;
            cout << (text.empty() ? "-" : text) << "\n";
            continue;
        }
        cin >> a;
        if (name == "open") { doc = &docs[a]; continue; }
        if (name == "number") {
            string number = doc->numberOf(a);
            cout << (number.empty() ? "none" : number) << "\n";
            continue;
        }
        bool done;
        if (name == "remove") done = doc->remove(a);
        else {
            cin >> b;
            if (name == "section") done = doc->addSection(a, b);
            else if (name == "para") done = doc->addParagraph(a, b);
            else {
                int place;
                cin >> place;
                done = doc->move(a, b, place);
            }
        }
        cout << (done ? "yes" : "no") << "\n";
    }
}
