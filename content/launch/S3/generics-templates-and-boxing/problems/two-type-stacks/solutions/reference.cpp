#include <bits/stdc++.h>
using namespace std;

// One stack, written once, for any item type T. The compiler makes a separate
// Stack<int> and Stack<string> from it, each with its items stored by value.
template <typename T>
class Stack {
    vector<T> items;

public:
    void push(const T& item) { items.push_back(item); }
    T pop() {
        T top = items.back();   // call only when the stack is not empty
        items.pop_back();
        return top;
    }
    bool empty() const { return items.empty(); }
    size_t size() const { return items.size(); }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Stack<int> nums;      // |x| <= 10^9 fits in int
    Stack<string> words;
    string out, op;
    for (int i = 0; i < q; i++) {
        cin >> op;
        if (op == "pushn") {
            int x;
            cin >> x;
            nums.push(x);   // viz: pushn
        } else if (op == "pushw") {
            string s;
            cin >> s;
            words.push(s);   // viz: pushw
        } else if (op == "popn") {
            out += nums.empty() ? "EMPTY" : to_string(nums.pop());   // viz: popn
            out += '\n';
        } else if (op == "popw") {
            out += words.empty() ? "EMPTY" : words.pop();   // viz: popw
            out += '\n';
        } else {
            out += to_string(nums.size()) + ' ' + to_string(words.size()) + '\n';   // viz: sizes
        }
    }
    cout << out;
    return 0;
}
