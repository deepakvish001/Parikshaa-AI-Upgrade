#include <bits/stdc++.h>
using namespace std;

// codes are strings over the first k letters. Return the new code, or "-".
string freeCode(int k, const vector<string>& codes) {
    vector<array<int, 26>> children(1);
    children[0].fill(0);
    vector<char> ends(1, 0);
    for (const string& code : codes) {
        int node = 0;
        for (char ch : code) {
            int c = ch - 'a';
            if (!children[node][c]) {
                children[node][c] = children.size();
                children.push_back({});
                children.back().fill(0);
                ends.push_back(0);
            }
            node = children[node][c];
        }
        ends[node] = 1;
    }
    vector<int> queued = {0}, from = {-1};
    vector<char> letter = {0};
    for (int head = 0; head < (int)queued.size(); head++) {
        int node = queued[head];
        for (int c = 0; c < k; c++) {
            int child = children[node][c];
            if (!child) {
                string path(1, 'a' + c);  // viz: found
                for (int at = head; at > 0; at = from[at]) path += letter[at];
                reverse(path.begin(), path.end());
                return path;
            }
            bool leaf = true;
            for (int d = 0; d < k; d++) if (children[child][d]) leaf = false;
            if (!ends[child] || !leaf) {
                queued.push_back(child);  // viz: push
                from.push_back(head);
                letter.push_back('a' + c);
            }
        }
    }
    return "-";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<string> codes(n);
    for (auto& code : codes) cin >> code;
    cout << freeCode(k, codes) << '\n';
    return 0;
}
