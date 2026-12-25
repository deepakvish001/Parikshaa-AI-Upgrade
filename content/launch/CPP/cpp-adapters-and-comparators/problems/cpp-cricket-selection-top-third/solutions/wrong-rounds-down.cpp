#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

class Selectors {
    priority_queue<int, vector<int>, greater<int>> top;
    priority_queue<int> rest;
    long long sum = 0;

public:
    void add(int score) {
        if (top.empty() || score > top.top()) {
            top.push(score);
            sum += score;
        } else {
            rest.push(score);
        }
        size_t want = (top.size() + rest.size()) / 3;
        if (want == 0) want = 1;
        while (top.size() > want) {
            sum -= top.top();
            rest.push(top.top());
            top.pop();
        }
        while (top.size() < want) {
            sum += rest.top();
            top.push(rest.top());
            rest.pop();
        }
    }
    int cut() {
        return top.top();
    }
    long long topSum() {
        return sum;
    }
};

int main() {
    int q;
    cin >> q;
    Selectors academy[2];
    while (q--) {
        int a, score;
        cin >> a >> score;
        Selectors& s = academy[a - 1];
        s.add(score);
        cout << s.cut() << ' ' << s.topSum() << '\n';
    }
    return 0;
}
