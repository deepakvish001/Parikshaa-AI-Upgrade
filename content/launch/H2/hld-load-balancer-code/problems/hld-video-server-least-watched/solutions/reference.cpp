#include <bits/stdc++.h>
using namespace std;

class LeastBusy {
    using Lesson = pair<int, int>;  // the minute it ends, the server

    vector<string> names;
    int limit;
    vector<int> count;
    priority_queue<Lesson, vector<Lesson>, greater<Lesson>> running;  // the first to end on top

public:
    LeastBusy(const vector<string>& names, int limit) : names(names), limit(limit), count(names.size(), 0) {}

    optional<string> start(int now, int minutes) {
        while (!running.empty() && running.top().first <= now) {
            count[running.top().second]--;
            running.pop();
        }
        int server = min_element(count.begin(), count.end()) - count.begin();
        if (count[server] == limit) return nullopt;
        count[server]++;
        running.push({now + minutes, server});
        return names[server];
    }
};

// ---- The program around your class. ----
int main() {
    string line, name;
    getline(cin, line);
    int q = stoi(line), limit, now, minutes;
    getline(cin, line);
    istringstream words(line);
    words >> limit;
    vector<string> names;
    while (words >> name) names.push_back(name);
    LeastBusy balancer(names, limit);
    for (int i = 1; i < q; i++) {
        cin >> now >> minutes;
        cout << balancer.start(now, minutes).value_or("full") << "\n";
    }
}
