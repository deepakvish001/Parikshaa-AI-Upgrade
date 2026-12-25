#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

class Selectors {
    static priority_queue<int, vector<int>, greater<int>> top;
    static priority_queue<int> rest;
    static long long sum;

public:
    void add(int score) {
        if (top.empty() || score > top.top()) {
            top.push(score);
            sum += score;
        } else {
            rest.push(score);
        }
        size_t want = (top.size() + rest.size() + 2) / 3;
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

priority_queue<int, vector<int>, greater<int>> Selectors::top;
priority_queue<int> Selectors::rest;
long long Selectors::sum = 0;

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
