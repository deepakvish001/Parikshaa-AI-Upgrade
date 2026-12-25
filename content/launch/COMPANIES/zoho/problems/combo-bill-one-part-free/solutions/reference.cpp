#include <bits/stdc++.h>
using namespace std;

long long billTotal(const string& slip) {
    struct Level { long long total; int parts; long long cheap; long long k; };
    const long long big = LLONG_MAX;
    vector<Level> stack;
    Level now{0, 0, big, 1};
    long long number = 0;
    auto add = [&](long long value) {
        long long part = now.k * value;
        now = {now.total + part, now.parts + 1, min(now.cheap, part), 1};
    };
    for (size_t i = 0; i <= slip.size(); i++) {
        char ch = i < slip.size() ? slip[i] : '+';
        if (ch >= '0' && ch <= '9') {
            number = number * 10 + (ch - '0');
        } else if (ch == '*') {
            now.k = number;
            number = 0;
        } else if (ch == '(') {
            stack.push_back(now);
            now = {0, 0, big, 1};
        } else {
            if (number) {
                add(number);  // viz: add
                number = 0;
            }
            if (ch == ')') {
                long long price = now.parts >= 3 ? now.total - now.cheap : now.total;
                now = stack.back();
                stack.pop_back();
                add(price);  // viz: close
            }
        }
    }
    return now.total;
}

int main() {
    string slip;
    cin >> slip;
    cout << billTotal(slip) << '\n';
    return 0;
}
