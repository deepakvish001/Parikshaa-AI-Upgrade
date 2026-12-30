#include <bits/stdc++.h>
using namespace std;

// The shop did not take the request; nothing was done.
struct ShopDown {};

// The shop's answer to the order in body. It throws ShopDown when the shop did nothing.
using Work = function<string(const string& sender, const string& body)>;

// What a body asks for.
struct Wish {
    string item;
    long long count;
};

Wish readWish(const string& body);  // written out below your class

class Once {
    struct Kept {
        int since;
        Wish wish;
        string answer;
    };

    Work work;
    int keep;
    map<pair<string, string>, Kept> kept;  // by sender and key

public:
    Once(Work work, int keep) : work(work), keep(keep) {}

    string handle(int now, const string& sender, const string& key, const string& body) {
        Wish wish = readWish(body);
        auto old = kept.find({sender, key});
        if (old != kept.end() && now - old->second.since < keep) {
            const Wish& first = old->second.wish;
            return first.item == wish.item && first.count == wish.count ? old->second.answer : "key used";
        }
        try {
            string answer = work(sender, body);
            kept[{sender, key}] = {now, wish, answer};
            return answer;
        } catch (const ShopDown&) {
            return "try again";
        }
    }
};

// ---- The program around your class. ----
struct Shop {
    map<string, long long> stock;
    bool open = true;
    int made = 0;

    string work(const string& body) {
        if (!open) throw ShopDown();
        Wish wish = readWish(body);
        if (stock[wish.item] < wish.count) return "sold out";
        stock[wish.item] -= wish.count;
        made++;
        return "order " + to_string(made);
    }
};

// One line of JSON: need.num("reads"), need.text("name"), need.list("pages"), and page.at(0).num() inside a list.
struct Json {
    char kind = 'n';  // n null, b yes or no, i number, s text, l list, m record
    long long number = 0;
    string words;
    vector<Json> items;
    vector<string> names;

    static Json read(const string& line) {
        size_t i = 0;
        return value(line, i);
    }

    bool isNull() const { return kind == 'n'; }
    bool isText() const { return kind == 's'; }
    long long num() const { return number; }
    const string& text() const { return words; }
    bool yes() const { return number != 0; }
    const vector<Json>& list() const { return items; }
    const Json& at(size_t i) const { return items.at(i); }
    bool has(const string& name) const { return std::find(names.begin(), names.end(), name) != names.end(); }
    const Json& get(const string& name) const { return items.at(std::find(names.begin(), names.end(), name) - names.begin()); }
    long long num(const string& name) const { return get(name).num(); }
    const string& text(const string& name) const { return get(name).text(); }
    const vector<Json>& list(const string& name) const { return get(name).list(); }

private:
    static bool skip(const string& s, size_t& i, char c) {
        while (i < s.size() && s[i] == ' ') i++;
        if (i < s.size() && s[i] == c) { i++; return true; }
        return false;
    }

    static string word(const string& s, size_t& i) {
        string out;
        while (s[i] != '"') {
            if (s[i] == '\\') i++;
            out += s[i++];
        }
        i++;
        return out;
    }

    static Json value(const string& s, size_t& i) {
        Json v;
        if (skip(s, i, '{')) {
            v.kind = 'm';
            while (!skip(s, i, '}')) {
                skip(s, i, ',');
                skip(s, i, '"');
                v.names.push_back(word(s, i));
                skip(s, i, ':');
                v.items.push_back(value(s, i));
            }
        } else if (skip(s, i, '[')) {
            v.kind = 'l';
            while (!skip(s, i, ']')) {
                skip(s, i, ',');
                v.items.push_back(value(s, i));
            }
        } else if (skip(s, i, '"')) {
            v.kind = 's';
            v.words = word(s, i);
        } else {
            size_t from = i;
            while (i < s.size() && string(",]} ").find(s[i]) == string::npos) i++;
            string t = s.substr(from, i - from);
            if (t == "true" || t == "false") {
                v.kind = 'b';
                v.number = t == "true";
            } else if (t != "null") {
                v.kind = 'i';
                v.number = stoll(t);
            }
        }
        return v;
    }
};

Wish readWish(const string& body) {
    Json json = Json::read(body);
    return {json.text("item"), json.num("count")};
}

int main() {
    int q, keep;
    cin >> q >> keep;
    Shop shop;
    Once once([&](const string&, const string& body) { return shop.work(body); }, keep);
    for (int i = 1; i < q; i++) {
        string kind;
        cin >> kind;
        if (kind == "stock") {
            string item;
            int count;
            cin >> item >> count;
            shop.stock[item] += count;
        } else if (kind == "ask") {
            int now;
            string sender, key, body;
            cin >> now >> sender >> key >> body;
            cout << once.handle(now, sender, key, body) + "\n";
        } else {
            shop.open = kind == "up";
        }
    }
    cout << "orders " << shop.made << "\n";
}
