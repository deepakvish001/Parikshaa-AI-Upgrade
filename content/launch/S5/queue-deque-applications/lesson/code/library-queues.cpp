#include <bits/stdc++.h>
using namespace std;

int main() {
    // queue<int>: push at the back, front() to look, pop() to remove (pop returns nothing).
    queue<int> q;
    for (int x : {5, 6, 7}) q.push(x);
    cout << "queue front " << q.front() << ", back " << q.back() << ", size " << q.size() << "\n";
    int first = q.front();           // read first, then pop
    q.pop();
    cout << "took " << first << ", now front " << q.front() << "\n";
    while (!q.empty()) q.pop();      // always check empty(): front() on an empty queue is UB
    cout << "empty: " << (q.empty() ? "yes" : "no") << "\n";

    // deque<int>: both ends, and d[i] in O(1).
    deque<int> d = {20, 30};
    d.push_front(10);
    d.push_back(40);
    cout << "deque d[0]=" << d[0] << " d[2]=" << d[2] << " size " << d.size() << "\n";
    d.pop_front();
    d.pop_back();
    cout << "after pop_front and pop_back: " << d.front() << " " << d.back() << "\n";

    // A queue of pairs: (name, pages).
    queue<pair<string, int>> jobs;
    jobs.push({"report", 4});
    jobs.push({"photo", 1});
    auto [name, pages] = jobs.front();
    cout << "next job " << name << " with " << pages << " pages\n";
    return 0;
}
