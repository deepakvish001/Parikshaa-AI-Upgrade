#include <bits/stdc++.h>
using namespace std;

static bool place(int a, const vector<vector<int>>& can, vector<int>& holder, vector<int>& job, vector<char>& seen) {
    for (int b : can[a]) {
        if (seen[b]) continue;
        seen[b] = 1;
        if (!holder[b] || place(holder[b], can, holder, job, seen)) {
            holder[b] = a;
            job[a] = b;
            return true;
        }
    }
    return false;
}

static int reach(const vector<vector<int>>& near, const vector<int>& mine, const vector<int>& other) {
    int count = near.size() - 1;
    vector<char> found(count + 1, 0);
    vector<int> todo;
    for (int x = 1; x <= count; x++)
        if (!mine[x]) {
            found[x] = 1;
            todo.push_back(x);
        }
    for (size_t i = 0; i < todo.size(); i++)
        for (int y : near[todo[i]]) {
            int z = other[y];
            if (z && !found[z]) {
                found[z] = 1;
                todo.push_back(z);
            }
        }
    return todo.size();
}

// pair i: karigar who[i] can do order what[i]. Return the number of useful lessons.
long long countLessons(int p, int q, const vector<int>& who, const vector<int>& what) {
    vector<vector<int>> can(p + 1), knows(q + 1);
    for (size_t i = 0; i < who.size(); i++) {
        can[who[i]].push_back(what[i]);
        knows[what[i]].push_back(who[i]);
    }
    vector<int> holder(q + 1, 0), job(p + 1, 0);
    bool grew = true;
    while (grew) {
        grew = false;
        vector<char> seen(q + 1, 0);
        for (int a = 1; a <= p; a++)
            if (!job[a] && place(a, can, holder, job, seen))
                grew = true;  // viz: match
    }
    long long freeSide = reach(can, job, holder);  // viz: left
    long long orderSide = reach(knows, holder, job);  // viz: right
    long long idle = 0, open = 0;
    for (int a = 1; a <= p; a++) idle += !job[a];
    for (int b = 1; b <= q; b++) open += !holder[b];
    return idle * open;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p, q, m;
    cin >> p >> q >> m;
    vector<int> who(m), what(m);
    for (int i = 0; i < m; i++) cin >> who[i] >> what[i];
    cout << countLessons(p, q, who, what) << '\n';
    return 0;
}
