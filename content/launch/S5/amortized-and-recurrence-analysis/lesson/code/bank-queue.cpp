#include <bits/stdc++.h>
using namespace std;

// A queue made of two stacks. Every push pays 3 coins:
// 1 coin for the push itself, 2 coins saved for later (one move, one pop).
// The real cost is paid from the bank. If the bank never goes negative,
// the real total is at most 3 coins per push.
stack<int> inS, outS;
long long bank = 0, realTotal = 0;

void push(int x) {
    bank += 3;
    inS.push(x);
    bank -= 1; realTotal += 1;
    printf("push %d   cost 1   bank %lld\n", x, bank);
}

void pop() {
    long long cost = 0;
    if (outS.empty()) {
        while (!inS.empty()) {           // move every item once
            outS.push(inS.top());
            inS.pop();
            cost++;
        }
    }
    int x = outS.top();
    outS.pop();
    cost++;
    bank -= cost; realTotal += cost;
    printf("pop  -> %d   cost %lld   bank %lld\n", x, cost, bank);
}

int main() {
    for (int x = 1; x <= 4; x++) push(x);
    pop(); pop();
    push(5); push(6);
    pop(); pop(); pop(); pop();
    printf("pushes 6, real total %lld, paid 18\n", realTotal);
    return 0;
}
