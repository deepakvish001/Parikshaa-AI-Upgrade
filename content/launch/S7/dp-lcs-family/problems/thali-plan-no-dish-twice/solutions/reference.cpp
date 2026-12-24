#include <bits/stdc++.h>
using namespace std;

struct Top {
    int v1 = 0, v2 = 0;
    char c1 = 0, c2 = 0;
    void push(int value, char letter) {
        if (value > v1) {
            if (letter != c1) { v2 = v1; c2 = c1; }
            v1 = value;
            c1 = letter;
        } else if (value > v2 && letter != c1) {
            v2 = value;
            c2 = letter;
        }
    }
};

int variedPlan(const vector<int>& score, const string& a, const string& b) {
    vector<Top> column(b.size());
    int answer = 0;
    for (char x : a) {
        Top left;
        for (size_t j = 0; j < b.size(); j++) {
            Top old = column[j];
            int value = 0;
            if (x == b[j]) value = score[x - 'a'] + (left.c1 != x ? left.v1 : left.v2);  // viz: match
            left.push(old.v1, old.c1);
            left.push(old.v2, old.c2);
            if (value) column[j].push(value, x);
            if (value > answer) answer = value;
        }
    }
    return answer;
}

int main() {
    vector<int> score(26);
    for (int& v : score) cin >> v;
    string a, b;
    cin >> a >> b;
    cout << variedPlan(score, a, b) << '\n';
    return 0;
}
