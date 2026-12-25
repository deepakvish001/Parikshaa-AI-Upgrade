#include <bits/stdc++.h>
using namespace std;

class PropShelf {
    vector<array<int, 27>> child;
    vector<int> last;

    void add(const string& word, int index) {
        for (size_t cut = 0; cut <= word.size(); cut++) {
            string key = word.substr(cut) + "{" + word;
            int node = 0;
            for (char ch : key) {
                if (!child[node][ch - 'a']) {
                    child[node][ch - 'a'] = child.size();
                    child.push_back({});
                    last.push_back(index);
                }
                node = child[node][ch - 'a'];
                last[node] = index;
            }
        }
    }

public:
    PropShelf(const vector<string>& words) {
        child.reserve(words.size() * 180 + 1);
        last.reserve(words.size() * 180 + 1);
        child.push_back({});
        last.push_back(-1);
        for (int index = 0; index < (int)words.size(); index++) {
            add(words[index], index);  // viz: word
        }
    }

    int latest(const string& start, const string& ending) {
        string key = ending + "{" + start;
        int node = 0;
        for (char ch : key) {
            node = child[node][ch - 'a'];
            if (!node) break;
        }
        int found = node ? last[node] : -1;  // viz: ask
        return found;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> words(n);
    for (string& w : words) cin >> w;
    PropShelf shelf(words);
    while (q--) {
        string start, ending;
        cin >> start >> ending;
        cout << shelf.latest(start, ending) << '\n';
    }
    return 0;
}
