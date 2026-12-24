#include <bits/stdc++.h>
using namespace std;

vector<string> chartNames(const vector<string>& kinds, const vector<string>& words, const vector<int>& ks) {
    vector<array<int, 26>> nxt(1);
    vector<int> below(1, 0), here(1, 0);
    vector<string> found;
    for (size_t i = 0; i < words.size(); i++) {
        int node = 0;
        if (kinds[i] == "add") {
            for (char ch : words[i]) {
                int c = ch - 'a';
                if (nxt[node][c] == 0) {
                    nxt[node][c] = nxt.size();
                    nxt.push_back({});
                    below.push_back(0);
                    here.push_back(0);
                }
                node = nxt[node][c];
                below[node]++;
            }
            here[node]++;
            continue;
        }
        for (char ch : words[i]) {
            node = nxt[node][ch - 'a'];
            if (node == 0) break;
        }
        int k = ks[i];
        string name = "-";
        if (node != 0 && k <= below[node]) {
            name = words[i];
            while (k > 0 && below[node] > here[node]) {
                if (k > below[node] - here[node]) break;
                for (int c = 0; c < 26; c++) {
                    int child = nxt[node][c];
                    if (child == 0) continue;
                    if (k <= below[child]) {
                        name += char('a' + c);
                        node = child;
                        break;
                    }
                    k -= below[child];
                }
            }
        }
        found.push_back(name);  // viz: ask
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<string> kinds(q), words(q);
    vector<int> ks(q, 0);
    for (int i = 0; i < q; i++) {
        cin >> kinds[i] >> words[i];
        if (kinds[i] == "ask") cin >> ks[i];
    }
    for (const string& s : chartNames(kinds, words, ks)) cout << s << '\n';
    return 0;
}
