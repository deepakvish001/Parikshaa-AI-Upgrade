At the school assembly `n` students must speak in the order of their numbers `0, 1, …, n - 1`. Each student is one thread, and the threads **arrive in any order**.

**Write the class `Assembly`** with the function `void speak(int pos, const function<void()>& say)`. It waits until all students with a smaller number have spoken, then calls `say()` once, on the calling thread. Every `pos` from `0` to `n - 1` calls `speak` exactly once on the same object.

Use `std::mutex`, and `CondVar` in place of `std::condition_variable`: it has the same `wait(lock)`, `wait(lock, predicate)`, `notify_one()` and `notify_all()`.

The program around the class is written for you. It starts the threads in the order of the input, and a sleeping thread may be woken although nothing has changed, as a real condition variable also allows. It prints the roll numbers in the order in which they were said.
