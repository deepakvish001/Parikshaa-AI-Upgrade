#include <bits/stdc++.h>
using namespace std;

vector<string> answerRegister(const vector<string>& kinds, const vector<string>& words) {
    vector<array<int, 26>> nxt(1);
    vector<char> isEnd(1, 0);
    vector<string> answers;
    for (size_t i = 0; i < words.size(); i++) {
        int node = 0;
        for (char ch : words[i]) {
            int c = ch - 'a';
            if (nxt[node][c] == 0) {
                if (kinds[i] == "ask") {
                    node = -1;
                    break;
                }
                nxt[node][c] = nxt.size();
                nxt.push_back({});
                isEnd.push_back(0);
            }
            node = nxt[node][c];
        }
        if (kinds[i] == "add") {
            isEnd[node] = 1;
        } else {
            answers.push_back(node < 0 ? "NONE" : isEnd[node] ? "FULL" : "START");  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<string> kinds(q), words(q);
    for (int i = 0; i < q; i++) cin >> kinds[i] >> words[i];
    for (const string& s : answerRegister(kinds, words)) cout << s << '\n';
    return 0;
}
