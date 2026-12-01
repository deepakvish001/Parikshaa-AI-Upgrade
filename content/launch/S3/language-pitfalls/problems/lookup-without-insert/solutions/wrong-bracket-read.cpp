#include <bits/stdc++.h>
using namespace std;

// Bug: reads with dict[w]. No word has 0 points, so "0 means unknown" gives the right answer
// for each query, but dict[w] also INSERTS every unknown word with 0 points. The dictionary
// grows, and those 0-point phantoms rank above every word with negative points.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, k;
    cin >> n >> q >> k;
    map<string, int> dict;
    for (int i = 0; i < n; i++) {
        string w;
        int s;
        cin >> w >> s;
        dict[w] = s;
    }
    string out;
    for (int j = 0; j < q; j++) {
        string w;
        cin >> w;
        int s = dict[w];
        if (s == 0) out += "unknown\n";
        else out += to_string(s) + '\n';
    }
    vector<pair<int, string>> ranked;
    for (auto& [w, s] : dict) ranked.push_back({-s, w});
    sort(ranked.begin(), ranked.end());
    out += to_string(dict.size());
    for (int i = 0; i < k; i++) out += ' ' + ranked[i].second;
    out += '\n';
    cout << out;
    return 0;
}
