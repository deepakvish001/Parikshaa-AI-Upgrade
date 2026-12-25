#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Token {
    string name;
    int group;
};

void serveOrder(vector<Token>& queue) {
    // TODO: your code here
}

int main() {
    int n;
    cin >> n;
    vector<Token> queue(n);
    for (auto& t : queue) cin >> t.name >> t.group;
    serveOrder(queue);
    for (const auto& t : queue) cout << t.name << '\n';
    return 0;
}
