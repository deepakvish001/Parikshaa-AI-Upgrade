#include <bits/stdc++.h>
using namespace std;

// A node that is dead throws this.
struct Down {};

// A version of a document. The text is nullopt when the document was deleted.
struct Found {
    int version;
    optional<string> text;
};

struct Node {
    map<string, Found> disk;
    bool dead = false;
    string fate;

    // What this node has of the document, or nullopt when it has never had it.
    optional<Found> get(const string& doc) {
        if (dead) throw Down();
        auto it = disk.find(doc);
        if (it == disk.end()) return nullopt;
        return it->second;
    }

    void put(const string& doc, int version, const optional<string>& text) {
        if (dead) throw Down();
        if (fate != "before") disk[doc] = {version, text};
        if (fate != "") {
            dead = true;
            fate = "";
            throw Down();
        }
    }
};

class Records {
    vector<Node*> nodes;
    int copies;
    function<int(const string&)> place;

public:
    Records(const vector<Node*>& nodes, int copies, function<int(const string&)> place) : nodes(nodes), copies(copies), place(place) {}

    optional<Found> read(const string& doc) {
        vector<pair<Node*, int>> answers;  // home, its version
        Found newest{0, nullopt};
        for (Node* home : homes(doc)) {
            try {
                Found found = home->get(doc).value_or(Found{0, nullopt});
                answers.push_back({home, found.version});
                if (found.version > newest.version) newest = found;
            } catch (const Down&) {
            }
        }
        if (!most(answers.size())) return nullopt;
        vector<Node*> behind;
        for (auto& [home, version] : answers)
            if (version < newest.version) behind.push_back(home);
        int sure = (int)(answers.size() - behind.size()) + put_all(behind, doc, newest.version, newest.text);
        if (!most(sure)) return nullopt;
        return newest;
    }

    string save(const string& doc, const optional<string>& text, int last) {
        optional<Found> found = read(doc);
        if (!found) return "unavailable";
        if (found->version != last) return "conflict " + to_string(found->version);
        number++;
        return (most(put_all(homes(doc), doc, number, text)) ? "saved " : "unsure ") + to_string(number);
    }

private:
    int number = 0;

    vector<Node*> homes(const string& doc) {
        vector<Node*> out;
        for (int i = 0; i < copies; i++) out.push_back(nodes[(place(doc) + i) % nodes.size()]);
        return out;
    }

    bool most(int count) { return count >= copies / 2 + 1; }

    // Puts to every one of these homes and counts those that confirmed.
    int put_all(const vector<Node*>& homes, const string& doc, int version, const optional<string>& text) {
        int sure = 0;
        for (Node* home : homes) {
            try {
                home->put(doc, version, text);
                sure++;
            } catch (const Down&) {
            }
        }
        return sure;
    }
};

// ---- The program around your class: it plays the nodes, their deaths and the clerks. ----
int main() {
    int q, count, copies;
    cin >> q >> count >> copies;
    vector<Node> nodes(count);
    vector<Node*> all;
    for (Node& node : nodes) all.push_back(&node);
    Records records(all, copies, [&](const string& doc) { return accumulate(doc.begin(), doc.end(), 0) % count; });
    map<pair<string, string>, int> heard;
    for (int line = 1; line < q; line++) {
        string kind, clerk, doc, text;
        cin >> kind;
        if (kind == "read") {
            cin >> clerk >> doc;
            optional<Found> found = records.read(doc);
            if (found) heard[{clerk, doc}] = found->version;
            cout << doc << " " << (found ? to_string(found->version) + " " + found->text.value_or("-") : "unavailable") << "\n";
        } else if (kind == "save") {
            cin >> clerk >> doc >> text;
            int& last = heard[{clerk, doc}];
            string answer = records.save(doc, text == "-" ? nullopt : optional<string>(text), last);
            if (answer.rfind("saved ", 0) == 0 || answer.rfind("conflict ", 0) == 0) last = stoi(answer.substr(answer.find(' ')));
            cout << doc << " " << answer << "\n";
        } else if (kind == "look") {
            for (int i = 0; i < count; i++) {
                cout << i << (nodes[i].dead ? " dead" : " alive");
                for (auto& [name, found] : nodes[i].disk) cout << " " << name << "=" << found.version;
                cout << "\n";
            }
        } else {
            int i;
            cin >> i;
            if (kind == "die") nodes[i].dead = true;
            else if (kind == "back") nodes[i].dead = false, nodes[i].fate = "";
            else nodes[i].fate = kind;
        }
    }
}
