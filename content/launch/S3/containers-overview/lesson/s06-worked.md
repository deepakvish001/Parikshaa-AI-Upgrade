Worked examples 1, 2 and 3 sit in the sections on sequence containers, pairs and iterators. Here is the 4th, where both ends of a line matter.

**Worked example 4: a window of the last 3 readings, and a palindrome test.**

- **The window.** Readings 4, 8, 15, 16, 23, 42 arrive in turn. Each new reading goes in at the back. When the window holds more than 3, the oldest leaves from the front, and its value is taken off the running sum. Each step is O(1), so n readings cost O(n). With a `vector`, removing from the front would shift every item: O(n) per step.
- **The palindrome.** Put the letters of a word in a deque and compare the front with the back. If they match, drop both and go on. "level" passes; "deque" fails at once, because d and e differ.

| Step | C++ `deque` | Java `ArrayDeque` |
|---|---|---|
| add at back | `push_back(x)` | `addLast(x)` |
| look at front / back | `front()`, `back()` | `peekFirst()`, `peekLast()` |
| remove from front / back | `pop_front()`, `pop_back()` | `pollFirst()`, `pollLast()` |
| empty? | `empty()` | `isEmpty()` |

> **Note:** In Java the letters are boxed as `Character`, so the test uses `equals`, not `==`. In C++, `front()` on an empty deque is undefined behaviour; in Java, `peekFirst()` returns `null`. Check for empty first.
