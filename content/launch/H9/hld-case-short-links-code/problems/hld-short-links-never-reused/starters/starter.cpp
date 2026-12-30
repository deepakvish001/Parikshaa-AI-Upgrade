#include <bits/stdc++.h>
using namespace std;

class Links {
public:
    Links(function<string(int)> draw, int length) {
        // TODO: keep what you need
    }

    // The code, or nullopt when the name is refused. name is nullopt when a code must be drawn.
    optional<string> create(int now, const string& request, const string& target, int life, const optional<string>& name) {
        return nullopt;
    }

    string open(int now, const string& typed) {
        return "unknown";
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
