#include <bits/stdc++.h>
using namespace std;

class Links {
    struct Link {
        string target;
        int end;
    };

    function<string(int)> draw;
    int length;
    unordered_map<string, Link> links;                // by clean code; a code never leaves it
    unordered_map<string, optional<string>> answers;  // request -> the first answer, nullopt too

    static string clean(string text) {
        for (char& c : text) {
            c = toupper(c);
            if (c == 'O') c = '0';
            if (c == 'I' || c == 'L') c = '1';
        }
        return text;
    }

    // A drawn code that no link ever had.
    string fresh() {
        for (int failed = 0;;) {
            string code = draw(length);
            if (!links.count(code)) return code;
            if (++failed == 3) {
                length++;
                failed = 0;
            }
        }
    }

public:
    Links(function<string(int)> draw, int length) : draw(draw), length(length) {}

    optional<string> create(int now, const string& request, const string& target, int life, const optional<string>& name) {
        if (auto old = answers.find(request); old != answers.end()) return old->second;
        optional<string> code = name ? clean(*name) : fresh();
        if (links.count(*code)) code = nullopt;
        else links[*code] = {target, now + life};
        answers[request] = code;
        return code;
    }

    string open(int now, const string& typed) {
        auto link = links.find(clean(typed));
        if (link == links.end()) return "unknown";
        return now < link->second.end ? link->second.target : "gone";
    }
};

// ---- The program around your class. ----
const string ALPHABET = "0123456789ABCDEFGHJKMNPQRSTUVWXYZ";

// A fixed list of random codes: the same seed gives the same codes in every run.
function<string(int)> random_source(long long seed, int size) {
    return [state = seed, size](int n) mutable {
        string code;
        while (n-- > 0) {
            state = (state * 1103515245 + 12345) % (1LL << 31);
            code += ALPHABET[(state >> 16) % size];
        }
        return code;
    };
}

int main() {
    int q, seed, size, length;
    cin >> q >> seed >> size >> length;
    Links links(random_source(seed, size), length);
    for (int i = 1; i < q; i++) {
        string kind, request, target, word;
        int now, life;
        cin >> kind >> now;
        if (kind == "open") {
            cin >> word;
            cout << links.open(now, word) << "\n";
            continue;
        }
        cin >> request >> target >> life;
        optional<string> name;
        if (kind == "name") {
            cin >> word;
            name = word;
        }
        cout << links.create(now, request, target, life, name).value_or("taken") << "\n";
    }
}
