A school canteen keeps order slips in a queue. The counter puts slips in, and cooks take them out, the **oldest first**. A cook who finds no slip waits for one.

**Write the class `OrderQueue`.** All its functions may be called by many threads at once.

- `void push(int slip)` puts a slip at the back.
- `int pop()` removes the front slip and returns it. If the queue is empty, it sleeps until there is one.
- `bool tryPop(int& slip)` never waits: it takes the front slip into `slip` and returns `true`, or returns `false` if the queue is empty.

Use `std::mutex`, and `CondVar` in place of `std::condition_variable` (same `wait`, `notify_one`, `notify_all`).

The program around the class is written for you. First it calls your functions from one thread, as the input says. Then `c` cooks start on the **empty** queue, and a sleeping cook may be woken although nothing has arrived. Only after that the counter pushes the new slips.
