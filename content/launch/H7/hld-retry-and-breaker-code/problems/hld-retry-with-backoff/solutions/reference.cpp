#include <bits/stdc++.h>
using namespace std;

// Sends one reading; returns the status of the last call.
string deliver(function<string()> call, function<void(int)> sleep, function<int()> jitter, int base, int cap, int limit) {
    string status = call();
    int full = min(base, cap);
    for (int calls = 1; calls < limit && (status == "busy" || status == "lost"); calls++) {
        sleep(full * jitter() / 100);
        full = min(2 * full, cap);
        status = call();
    }
    return status;
}

// ---- The program around your function. ----
int main() {
    int q, base, cap, limit;
    cin >> q >> base >> cap >> limit;
    string line, word;
    getline(cin, line);
    getline(cin, line);
    istringstream third(line);
    vector<int> numbers;
    while (third >> word) numbers.push_back(stoi(word));
    long long clock = 0;
    size_t used = 0;
    auto sleep = [&](int ms) { clock += ms; };
    auto jitter = [&]() { return numbers[used++ % numbers.size()]; };
    for (int i = 2; i < q; i++) {
        getline(cin, line);
        istringstream words(line);
        string name;
        words >> name;
        vector<string> plan;
        while (words >> word) plan.push_back(word);
        vector<long long> begins;
        auto call = [&]() {
            const string& now = plan[min(begins.size(), plan.size() - 1)];
            size_t colon = now.find(':');
            begins.push_back(clock);
            clock += stoi(now.substr(colon + 1));
            return now.substr(0, colon);
        };
        string status = deliver(call, sleep, jitter, base, cap, limit);
        cout << name << " " << status << " calls";
        for (long long begin : begins) cout << " " << begin;
        cout << " end " << clock << "\n";
    }
}
