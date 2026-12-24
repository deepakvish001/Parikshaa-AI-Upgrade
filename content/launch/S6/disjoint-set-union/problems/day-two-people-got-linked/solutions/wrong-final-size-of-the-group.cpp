#include <bits/stdc++.h>
using namespace std;

// Return {friendship number, group size} for each question.
vector<pair<int, int>> firstLinked(int n, const vector<pair<int, int>>& friendships, const vector<pair<int, int>>& questions) {
    int never = (int)friendships.size() + 1;
    vector<int> parent(n + 1), size_(n + 1, 1), when(n + 1, never), grown(n + 1, 0);
    iota(parent.begin(), parent.end(), 0);
    int number = 0;
    for (auto [a, b] : friendships) {
        number++;
        while (parent[a] != a) a = parent[a];
        while (parent[b] != b) b = parent[b];
        if (a != b) {
            if (size_[a] < size_[b]) swap(a, b);
            parent[b] = a;
            size_[a] += size_[b];
            when[b] = number;
            grown[b] = size_[a];
        }
        a = parent[a];  // viz: friend
    }
    vector<pair<int, int>> answers;
    for (auto [a, b] : questions) {
        int time = 0, group = 1;
        while (a != b) {
            if (when[a] > when[b]) swap(a, b);
            if (when[a] == never) {
                time = -1;
                group = 0;
                break;
            }
            time = when[a];
            {
                int top = a;
                while (parent[top] != top) top = parent[top];
                group = size_[top];
            }
            a = parent[a];
        }
        answers.push_back({time, group});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, p;
    cin >> n >> m >> p;
    vector<pair<int, int>> friendships(m), questions(p);
    for (auto& f : friendships) cin >> f.first >> f.second;
    for (auto& f : questions) cin >> f.first >> f.second;
    for (auto [time, group] : firstLinked(n, friendships, questions)) cout << time << ' ' << group << '\n';
    return 0;
}
