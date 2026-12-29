#include <bits/stdc++.h>
using namespace std;

struct Step {
    string name, word;
};

struct EditorCommand {
    virtual ~EditorCommand() = default;
    virtual string name() const = 0;
    virtual string run(const string& text, const string& word) = 0;
};

class Append : public EditorCommand {
public:
    string name() const override { return "append"; }
    string run(const string& text, const string& word) override { return text + word; }
};

class Cut : public EditorCommand {
public:
    string name() const override { return "cut"; }
    string run(const string& text, const string& word) override { return text.substr(0, text.find(word)); }
};

class Editor {
    string content;
    map<string, shared_ptr<EditorCommand>> commands;
    vector<string> missed;

public:
    bool install(shared_ptr<EditorCommand> command) {
        string name = command->name();
        if (!commands.emplace(name, command).second) return false;
        missed.erase(std::remove(missed.begin(), missed.end(), name), missed.end());
        return true;
    }
    bool remove(const string& name) { return commands.erase(name) > 0; }
    bool run(const vector<Step>& steps) {
        bool allKnown = true;
        for (const Step& step : steps) {
            if (commands.count(step.name)) continue;
            allKnown = false;
            if (find(missed.begin(), missed.end(), step.name) == missed.end()) missed.push_back(step.name);
        }
        if (!allKnown) return false;
        for (const Step& step : steps) content = commands[step.name]->run(content, step.word);
        return true;
    }
    string text() const { return content; }
    vector<string> names() const {
        vector<string> result;
        for (const auto& entry : commands) result.push_back(entry.first);
        return result;
    }
    vector<string> unknown() const { return missed; }
};

// ---- The program around your classes. ----
class Reverse : public EditorCommand {
public:
    string name() const override { return "reverse"; }
    string run(const string& text, const string&) override { return string(text.rbegin(), text.rend()); }
};

class Stamp : public EditorCommand {
    int runs = 0;

public:
    string name() const override { return "stamp"; }
    string run(const string& text, const string&) override { return text + to_string(++runs); }
};

class Tag : public EditorCommand {
    string label;

public:
    explicit Tag(string label) : label(label) {}
    string name() const override { return label; }
    string run(const string& text, const string&) override { return label + text; }
};

shared_ptr<EditorCommand> make(const string& kind) {
    if (kind == "append") return make_shared<Append>();
    if (kind == "cut") return make_shared<Cut>();
    if (kind == "reverse") return make_shared<Reverse>();
    return make_shared<Stamp>();
}

int main() {
    int q, k;
    cin >> q;
    Editor editor;
    while (q--) {
        string word, name;
        cin >> word;
        if (word == "new") { editor = Editor(); continue; }
        if (word == "plug") { cin >> name; cout << (editor.install(make(name)) ? "added" : "taken"); }
        else if (word == "tag") { cin >> name; cout << (editor.install(make_shared<Tag>(name)) ? "added" : "taken"); }
        else if (word == "unplug") { cin >> name; cout << (editor.remove(name) ? "removed" : "absent"); }
        else if (word == "run") {
            cin >> k;
            vector<Step> steps(k);
            for (Step& step : steps) cin >> step.name >> step.word;
            cout << (editor.run(steps) ? "done" : "unknown");
        }
        else if (word == "text") cout << (editor.text().empty() ? "-" : editor.text());
        else {
            string line;
            for (const auto& n : word == "names" ? editor.names() : editor.unknown()) line += (line.empty() ? "" : " ") + n;
            cout << (line.empty() ? "-" : line);
        }
        cout << "\n";
    }
}
