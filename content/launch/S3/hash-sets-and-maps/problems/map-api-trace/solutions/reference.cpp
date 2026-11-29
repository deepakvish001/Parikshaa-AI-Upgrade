#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

string nextWord() {
    while (pos < len && buf[pos] <= ' ') pos++;
    size_t start = pos;
    while (pos < len && buf[pos] > ' ') pos++;
    return string(buf + start, pos - start);
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int q = stoi(nextWord());
    unordered_map<string, int> store;
    store.reserve(2 * q);
    string out;
    for (int i = 0; i < q; i++) {
        string op = nextWord();
        if (op == "size") {
            out += to_string(store.size()) + "\n";   // viz: size
            continue;
        }
        string k = nextWord();
        if (op == "set") {
            store[k] = stoi(nextWord());   // viz: set
        } else if (op == "get") {
            // Read with find: looking never adds the key.
            auto it = store.find(k);
            out += (it == store.end() ? string("MISSING") : to_string(it->second)) + "\n";   // viz: get
        } else if (op == "del") {
            out += (store.erase(k) == 1 ? "OK\n" : "MISSING\n");   // viz: del
        } else {
            out += to_string(++store[k]) + "\n";   // viz: inc
        }
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
