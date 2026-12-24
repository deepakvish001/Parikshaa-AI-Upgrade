#include <bits/stdc++.h>
using namespace std;

struct Group {
    vector<int> parts;  // a letter is stored as minus its code, a bracket as its index
    long long size = 0;
    long long repeat = 1;
};

// Returns the k-th letter of the expanded code, or '-'.
char kthBook(const string& code, long long k) {
    vector<Group> groups(1);
    vector<int> open{0};
    long long number = 0;
    for (char ch : code) {
        if (isdigit((unsigned char)ch)) {
            number = number * 10 + (ch - '0');
        } else if (ch == '(') {
            Group fresh;
            fresh.repeat = number;
            groups.push_back(fresh);
            open.push_back((int)groups.size() - 1);
            number = 0;
        } else if (ch == ')') {
            const int done = open.back();
            open.pop_back();
            groups[open.back()].parts.push_back(done);
            groups[open.back()].size += groups[done].repeat * groups[done].size;  // viz: close
        } else {
            groups[open.back()].parts.push_back(-ch);
            groups[open.back()].size += 1;
        }
    }
    if (k > groups[0].size) return '-';
    long long left = k - 1;
    int group = 0, at = 0;
    while (true) {
        const int part = groups[group].parts[at];
        const long long length = part < 0 ? 1 : groups[part].repeat * groups[part].size;
        if (left >= length) {
            left -= length;  // viz: skip
            at++;
        } else if (part < 0) {
            return (char)(-part);
        } else {
            left %= groups[part].size;  // viz: enter
            group = part;
            at = 0;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string code;
    long long k;
    cin >> code >> k;
    cout << kthBook(code, k) << '\n';
    return 0;
}
