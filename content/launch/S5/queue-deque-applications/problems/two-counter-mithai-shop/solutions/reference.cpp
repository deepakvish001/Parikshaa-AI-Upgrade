#include <bits/stdc++.h>
using namespace std;

// qa and qb hold the finish times of the people at counters A and B, first in line at the front.
queue<long long> qa, qb;

int pickCounter(long long a) {
    // Everyone whose packing ends at time a or earlier has left before the new customer looks.
    for (queue<long long>* q : {&qa, &qb}) {
        while (!q->empty() && q->front() <= a) {
            q->pop();  // viz: leave
        }
    }
    // Fewer people wins; a tie goes to counter A.
    return qa.size() <= qb.size() ? 0 : 1;
}

long long joinCounter(int c, long long a, long long s) {
    queue<long long>& q = (c == 0 ? qa : qb);
    // Packing starts when the customer arrives or when the last person there is done, whichever is later.
    long long start = q.empty() ? a : max(a, q.back());
    long long finish = start + s;
    q.push(finish);  // viz: join
    return finish;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string out;
    for (int i = 0; i < n; i++) {
        long long a, s;
        cin >> a >> s;
        int c = pickCounter(a);
        long long finish = joinCounter(c, a, s);
        out += (c == 0 ? 'A' : 'B');
        out += ' ';
        out += to_string(finish);
        out += '\n';
    }
    cout << out;
    return 0;
}
