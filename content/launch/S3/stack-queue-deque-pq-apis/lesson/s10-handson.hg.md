**Task: push, pop aur peek wali min priority queue.** q commands padho (1 ≤ q ≤ 2 · 10^5): "push x" jahan |x| ≤ 10^9, "pop" (sabse chhota hatao aur print karo) ya "peek" (sabse chhota print karo aur rakho). Khaali queue par pop aur peek EMPTY print karte hain. push 5, push 2, push 8, peek, pop, pop, push 1, peek, pop, pop, pop ke liye output 2, 2, 5, 1, 1, 8, EMPTY hai.

C++ me `priority_queue<long long, vector<long long>, greater<long long>>` aur Java me `PriorityQueue<Long>` use karo: har command O(log q). Starter har command padhta hai aur EMPTY print karta hai; sirf queue gayab hai.

Jaal: C++ `priority_queue` default me max-heap hai, `pop()` kuch nahi lautata, aur khaali queue par `top()` undefined hai, to pehle `empty()` check karo. Java me khaali hone par `poll()` aur `peek()` `null` lautate hain; print ya unbox karne se pehle use test karo.
