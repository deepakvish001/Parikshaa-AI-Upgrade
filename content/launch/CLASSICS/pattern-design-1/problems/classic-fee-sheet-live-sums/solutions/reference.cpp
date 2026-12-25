#include <bits/stdc++.h>
using namespace std;

static int spot(const string& name) {
    return (stoi(name.substr(1)) - 1) * 26 + name[0] - 'A';
}

struct Sheet {
    vector<long long> number = vector<long long>(676, 0);
    vector<vector<pair<int, int>>> parts = vector<vector<pair<int, int>>>(676);
    vector<long long> memo = vector<long long>(676, 0);
    vector<char> done = vector<char>(676, 0);

    long long value(int i) {
        if (parts[i].empty()) return number[i];
        if (!done[i]) {
            long long total = 0;
            for (auto [j, times] : parts[i]) total += times * value(j);
            memo[i] = total;
            done[i] = 1;  // viz: eval
        }
        return memo[i];
    }

    void setValue(const string& cell, long long v) {
        int i = spot(cell);
        number[i] = v;
        parts[i].clear();
    }

    void setSum(const string& cell, const vector<string>& refs) {
        vector<int> count(676, 0);
        for (const string& ref : refs) {
            size_t colon = ref.find(':');
            int first = spot(ref.substr(0, colon));
            int last = colon == string::npos ? first : spot(ref.substr(colon + 1));
            for (int row = first / 26; row <= last / 26; row++)
                for (int col = first % 26; col <= last % 26; col++) count[row * 26 + col]++;
        }
        vector<pair<int, int>>& list = parts[spot(cell)];
        list.clear();
        for (int j = 0; j < 676; j++) {
            if (count[j]) list.push_back({j, count[j]});
        }  // viz: formula
    }

    long long get(const string& cell) {
        fill(done.begin(), done.end(), 0);
        long long answer = value(spot(cell));
        return answer;  // viz: read
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Sheet sheet;
    while (q--) {
        string command, cell;
        cin >> command >> cell;
        if (command == "set") {
            long long v;
            cin >> v;
            sheet.setValue(cell, v);
        } else if (command == "sum") {
            int k;
            cin >> k;
            vector<string> refs(k);
            for (auto& ref : refs) cin >> ref;
            sheet.setSum(cell, refs);
        } else {
            cout << sheet.get(cell) << '\n';
        }
    }
    return 0;
}
