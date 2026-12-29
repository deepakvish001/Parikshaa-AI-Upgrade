#include <bits/stdc++.h>
using namespace std;

class Email {
    vector<string> to, cc;
    string subject;
    vector<string> lines;

    static string words(const vector<string>& a) {
        string s;
        for (const auto& x : a) s += (s.empty() ? "" : " ") + x;
        return s.empty() ? "-" : s;
    }

public:
    Email(vector<string> to, vector<string> cc, string subject, vector<string> lines)
        : to(move(to)), cc(move(cc)), subject(move(subject)), lines(move(lines)) {}
    string show() const {
        return "to " + words(to) + " cc " + words(cc) + " subject " + subject + " body " + words(lines);
    }
};

class EmailBuilder {
    vector<string> receivers, copies, body;
    string about = "no-subject";

public:
    EmailBuilder& to(const string& name) {
        receivers.push_back(name);
        return *this;
    }
    EmailBuilder& cc(const string& name) {
        copies.push_back(name);
        return *this;
    }
    EmailBuilder& subject(const string& word) {
        about = word;
        return *this;
    }
    EmailBuilder& line(const string& word) {
        body.push_back(word);
        return *this;
    }
    Email build() const {
        if (receivers.empty()) throw invalid_argument("an email needs a receiver");
        return Email(receivers, copies, about, body);
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, EmailBuilder> drafts;
    while (q--) {
        string name, d, x, y;
        cin >> name >> d;
        EmailBuilder& draft = drafts[d];
        if (name == "new") draft = EmailBuilder();
        else if (name == "to") { cin >> x; draft.to(x); }
        else if (name == "cc") { cin >> x; draft.cc(x); }
        else if (name == "subject") { cin >> x; draft.subject(x); }
        else if (name == "line") { cin >> x; draft.line(x); }
        else if (name == "hurry") { cin >> x >> y; draft.to(x).subject(y).line("reply-soon"); }
        else {
            try {
                cout << draft.build().show() << "\n";
            } catch (const invalid_argument&) {
                cout << "refused\n";
            }
        }
    }
}
