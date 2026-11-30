## Problem

**Keep a queue of badges under 4 commands: `R k` moves the front badge to the back `k` times, `F` prints the front, `D` prints and removes the front, and `A x` adds `x` at the back. Print `EMPTY` for `F` or `D` on an empty queue.**

```
Input:
4 10
7 3 9 5
F
R 2
F
D
R 5
F
A 8
R 999999999999999997
D
F

Output:
7
9
9
3
5
7
```

The roster starts as 7 3 9 5, so the 1st `F` prints 7. After `R 2` it is 9 5 7 3, and `F` prints 9. `D` prints 9 and sends that guard home. `R 5` on 3 guards turns the roster to 3 5 7, so `F` prints 3. Guard 8 joins at the back. The huge rotation is the same as 1 move, so the roster becomes 5 7 8 3. `D` prints 5, and the last `F` prints 7.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The roster is a queue.** Guards leave from the front (`D`) and join at the back (`A`). That is first in, first out.
- **A night moves the front guard to the back.** The other guards keep their order. So `R k` is "take the front and put it at the back", done `k` times.
- **`k` can be as large as 10^18.** Nobody can make 10^18 moves. We must find a shortcut.
- **The size changes.** `D` removes a guard and `A` adds one. So the same `k` can mean different things at different moments.
- **The roster can become empty.** Then `R` does nothing, and `F` and `D` print `EMPTY`.

The shape of the solution, before we know it:

```
read the roster into a queue -> for each command: turn, read, remove or add -> print the collected lines
```

> **Note:** `k` goes up to 10^18. A 32-bit `int` holds at most 2147483647, about 2 · 10^9. So `k` must be a 64-bit number: `long long` in C++, `long` in Java. In JavaScript a plain `Number` is exact only up to 2^53, about 9 · 10^15, so the JavaScript reference reads `k` as a `BigInt`.

### Questions about the input

- How many guards at the start? **From 1 to 1000.**
- How many commands? **From 1 to 10^5.**
- How big is `k`? **From 0 to 10^18.** It needs 64 bits.
- How big is the roster at any moment? **From 0 to 1000.** It starts with at least 1, `D` can empty it, and `A` never pushes it past 1000.

### Questions about the output

- How many lines? **1 for every `F` and every `D`.** `R` and `A` print nothing.
- What is on a line? **A badge, or the word `EMPTY`.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the roster `7 3 9 5` with the 10 commands above → `7 9 9 3 5 7`.

**Why this example?** It has every command. It has a rotation by more than the size (`R 5` on 3 guards) and a huge rotation (`R 999999999999999997`). And a guard leaves between 2 rotations, so the size is 4, then 3, then 4 again.

**Example 2:** the roster `42` with `R 999999999999999999`, `D`, `R 7`, `F`, `D`, `A 6`, `R 3`, `F` → `42 EMPTY EMPTY 6`.

**Why this example?** With 1 guard, every rotation changes nothing. After the `D` the roster is empty. Then `R 7` must do nothing, and `F` and `D` must print `EMPTY` instead of crashing. Later a new guard joins, and the roster works again.

**Example 3:** the roster `10 20 30` with `R 0`, `F`, `R 4000000000`, `F`, `D` → `10 20 20`.

**Why this example?** `R 0` is a real command that moves nobody. And 4000000000 is bigger than a 32-bit `int` can hold. A program that reads `k` into an `int` gets a different number here.

What did we do by hand in Example 1? For `R 2` we moved 7 to the back, then 3 to the back. That is fine for a small `k`. Now look at `R 5`. Just before it, the roster is 5 7 3. Move 5 to the back: 7 3 5. Move 7: 3 5 7. Move 3: 5 7 3. After 3 moves the roster is back where it started! So the next 2 moves do the real work: 7 3 5, then 3 5 7. In short, 5 moves are the same as 5 − 3 = 2 moves.

Observations:

- **`size` moves bring the roster back to the start.** Every guard goes to the back once, in the same order.
- So `k` moves are the same as `k % size` moves. Any full rounds of `size` moves can be dropped.
- `k % size` is less than `size`, and the size is at most 1000. So every `R` needs fewer than 1000 moves, even when `k` is 10^18.
- Every other command touches only the front or the back. A queue does those in O(1).

Let's check the huge `k` of Example 1. At that moment there are 4 guards. 10^18 is divisible by 4, because 100 is divisible by 4. So 999999999999999997 = 10^18 − 3 leaves 4 − 3 = 1 when divided by 4. One move: 3 5 7 8 becomes 5 7 8 3. That matches the output.

### Brute force

Let's first write something we are sure is correct. Do exactly what the story says: for `R k`, move the front guard to the back, `k` times.

```
for each command:
    R k:  repeat k times: x = front; remove front; add x at back
    F:    print front, or EMPTY
    D:    print front and remove it, or EMPTY
    A x:  add x at back
```

This is clearly correct. Each move is O(1). But a single `R 1000000000000000000` asks for 10^18 moves. Even at 10^9 moves a second, that is more than 30 years. We ran this code in C++ on the samples, and it did not finish any of them, because sample 1 already has a huge `k`.

Now the tempting wrong turn. We have found the trick `k % size`, and the statement gives us `n`, the size at the start. So we compute `m = k % n` once per `R` and move on. Run sample 1. `R 2` is 2 % 4 = 2 moves: 9 5 7 3, right. `D` removes 9: 5 7 3. Now `R 5`. The code computes 5 % 4 = 1, so it makes 1 move: 7 3 5. The next `F` prints 7. **But this gives the wrong answer!** The roster has 3 guards at that moment, not 4. The right count is 5 % 3 = 2 moves, which gives 3 5 7, and `F` must print 3. A full round is `size` moves for the size the roster has right now. When a guard leaves or joins, the length of a round changes with it.

The same reason kills a 2nd idea: "add up all the `k` values and turn once at the end". That only works when nothing happens between the rotations. Here `F` and `D` read the front between them, and `D` and `A` change the size. So every `R` must be done at its own moment, on the roster as it is at that moment.

> **Note:** The size in `k % size` is the size when the `R` comes, not `n`. In sample 1, the same kind of rotation is taken mod 4, then mod 3, then mod 4 again. Using `n` for every rotation is a common slip when a queue can grow and shrink.

There is 1 more trap: the empty roster. If every guard has left, the size is 0, and `k % 0` is a division by zero. In Java, `k % dq.size()` with a size of 0 throws `ArithmeticException: / by zero`, and the program stops with a runtime error. In C++ it is undefined behaviour, which usually crashes the program. The statement says an `R` on an empty roster does nothing, so we test for an empty roster first and skip the rotation.

### Optimal

Keep the roster in a double-ended queue. For each command:

```
R k:  if the roster is not empty:
          m = k % size
          move the front to the back, m times
F:    print the front, or EMPTY if the roster is empty
D:    print the front and remove it, or EMPTY if the roster is empty
A x:  add x at the back
```

Why is it correct? After every command the container holds exactly the roster, in order. `F`, `D` and `A` are the plain queue operations. And an `R k` gives the same roster as `k` single moves, because every block of `size` moves changes nothing. So `m = k % size` moves are enough, and they are exactly the moves that are left after the full rounds.

How fast is it? Each `R` makes `m < size ≤ 1000` moves, and each move is O(1). With 10^5 commands that is at most about 10^8 simple steps.

We can halve that. Moving the front to the back `m` times gives the same roster as moving the back to the front `size − m` times. Check it with 4 guards and `m = 3`: 1 2 3 4 → 3 moves front to back → 4 1 2 3. And 1 move back to front: 4 1 2 3. The same. So the references pick the shorter way: `m` moves front to back when `m ≤ size − m`, else `size − m` moves back to front. Now every `R` costs at most `size / 2`, at most 500 moves, and 10^5 commands cost at most 5 · 10^7 steps. This is the reason to use a deque here and not a plain queue: a deque can push and pop at both ends.

Now let's look closely at each language, because this chapter is about using the library well.

**C++: `deque<int>`.** `dq.front()` reads the front and `dq.back()` reads the back. `dq.push_back(x)` and `dq.push_front(x)` add. `dq.pop_front()` and `dq.pop_back()` remove, and they return `void`. So you cannot write `int x = dq.pop_front();`. It does not compile. You read first and remove second:

```
dq.push_back(dq.front());   // copy the front to the back
dq.pop_front();             // then remove the old front
```

For `D` it is the same pair: `int x = dq.front(); dq.pop_front();`. Calling `front()` or `pop_front()` on an empty deque is undefined behaviour, so every `F` and `D` checks `dq.empty()` first. A `std::queue<int>` would also work for `F`, `D` and `A`, and for rotations front to back, but it has no `push_front`, so it cannot take the shorter way.

**Java: `ArrayDeque<Integer>`.** `addLast(x)` and `addFirst(x)` add. `pollFirst()` and `pollLast()` remove and return the element. `peekFirst()` reads the front without removing it. A rotation step is 1 line: `dq.addLast(dq.pollFirst())`. On an empty deque, `pollFirst()` and `peekFirst()` do not throw; they return `null`. If you append that `null` to the output, the line says `null` instead of `EMPTY`. So the reference tests `dq.isEmpty()` before every `F` and `D`. The cousins `removeFirst()` and `getFirst()` throw `NoSuchElementException` on an empty deque instead.

> **Note:** In Java, `ArrayDeque` does not accept `null` elements: `addLast(null)` throws `NullPointerException`. That is why `pollFirst()` can use `null` to mean "empty". `LinkedList` also implements `Deque`, but `ArrayDeque` is faster, because it keeps the elements in 1 array instead of 1 node per element.

**Python: `collections.deque`.** `popleft()` and `append()` are O(1), and `dq.rotate(-m)` moves the first `m` elements to the back in 1 call. A negative argument turns to the left, which is our direction. Inside, `rotate` also takes the shorter way. A plain list would be slow here: `list.pop(0)` shifts every other element, so it is O(size).

**C and JavaScript: a ring buffer.** Neither language has a deque. The roster never holds more than 1000 badges, so both references use a fixed array of 1024 slots, a `head` index and a `size`. The front is `ring[head]`. Moving the front to the back copies it to slot `(head + size) % 1024` and moves `head` 1 step on. Moving the back to the front moves `head` 1 step back and copies the last badge there. Both are O(1).

What if someone reads `k` into a 32-bit `int`? In C++ the reader builds the number in 64 bits and then the cast keeps only the low 32 bits. Take sample 1: 999999999999999997 becomes −1486618627. In C++ the remainder of a negative number is negative: `−1486618627 % 4 = −3`. The loop runs no times, so the roster does not move. The program then prints 3 where the answer is 5. The rule: a value up to 10^18 lives in `long long` or `long` from the moment it is read.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is `k` read into a 64-bit variable (`long long`, `long`, `BigInt`)?
- Is the rotation skipped when the roster is empty, before any `% size`?
- Is the size the size right now, not `n`?
- In C++, is the front read before `pop_front()`?
- In Java, is `isEmpty()` tested before `peekFirst()` and `pollFirst()`, so no `null` is printed?
- Is the output collected in 1 string and printed once?

[[code-tabs]]

The C++ and Java code have the same 3 parts: read, run the commands, print. In C++ the reader takes the whole input with 1 `fread`. It reads a command letter, and for `R` and `A` also 1 number, built in a `long long`. The lines go into 1 `string` that is written with 1 `fwrite`. In Java a `DataInputStream` reads bytes and builds each number in a `long`, and a `StringBuilder` collects the lines for 1 `print`. In both, the rotation first computes `m = k % size`, then picks the shorter direction.

## Testing / Reflection

Let's run the code on sample 1 and watch the roster.

[[visual:roster-dry-run]]

The 1st `F` prints 7. `R 2`: 2 % 4 = 2, so the roster turns 2 steps and becomes 9 5 7 3. `F` prints 9. `D` prints 9 and leaves 5 7 3. `R 5`: 5 % 3 = 2, so it becomes 3 5 7, and `F` prints 3. `A 8` gives 3 5 7 8. `R 999999999999999997`: the remainder mod 4 is 1, so 1 step: 5 7 8 3. `D` prints 5 and leaves 7 8 3. The last `F` prints 7. The output is 7 9 9 3 5 7.

**Time complexity:** O(q · S), where S ≤ 1000 is the largest size of the roster. Each `R` makes at most `S / 2` moves, each in O(1). `F`, `D` and `A` are O(1). With the numbers here that is at most 5 · 10^7 moves.

**Space complexity:** O(S) for the roster, plus O(q) for the output.

Interesting observations:

- **A full round changes nothing.** That is why `k % size` works, and it is the whole trick for a huge `k`.
- **The size is a moving target.** Each `R` must be reduced by the size at its own moment.
- **Division by zero hides in `% size`.** Any modulo by a container's size needs an empty check first.
- **A deque beats a queue when the shorter way is the other way round.** Both ends are O(1).

How we tested it:

- The brute force, which makes `k % size` single moves on a Python list, checked every small test.
- Every sample has a `k` that the literal loop cannot finish, which catches "make `k` moves".
- Tests with `k` near 2^31, at 2^32 + 1 and up to 10^18 catch a 32-bit `k`.
- Tests where every guard leaves and then an `R` comes catch the division by zero.
- Tests with 1000 guards and rotations of half the size give the most moves a correct program makes.

Common mistakes:

- Moving guards `k` times without `k % size`.
- Reading `k` into `int`, or into a JavaScript `Number`.
- Taking `k % n` with the starting size instead of the current size.
- Computing `k % size` before checking that the roster is not empty.
- Writing `int x = dq.pop_front();` in C++, or printing a `null` from `pollFirst()` in Java.

Related problems in this chapter: `ticket-counter-queue` (a plain FIFO queue with joins and serves) and `two-end-deck` (a deque that works at both ends).

Interview follow-ups:

- **What if `R` can also turn the other way, back to front?** Turning right by `k` is turning left by `size − (k % size)`. Reduce, then use the same code.
- **What if the roster has 10^5 guards and 10^5 rotations?** Then even `size / 2` moves per `R` are too many: about 5 · 10^9. If guards only rotate (no `D` and no `A`), keep the badges in an array and 1 offset: the front is at index `offset`, and `R k` is `offset = (offset + k) % size`, which is O(1). With removals as well, you need a structure that finds the i-th element fast, which comes later in the course.
- **What if many `R` commands come in a row?** Add their `k` values mod the size while no `D` or `A` comes between them, and turn once. The sum can pass 10^18, so reduce each `k` mod the size before adding.
- **What if we want the whole roster printed after each command?** That is O(size) per command, so the output itself becomes the limit.

**Revision card:** a queue with `R k` (front to back `k` times, `k` up to 10^18), `F`, `D` and `A x`: use a C++ `deque` or a Java `ArrayDeque`. At every `R` on a non-empty roster, make `k % size` moves, or `size − (k % size)` moves back to front when that is shorter. In C++ read `front()` before `pop_front()`; in Java `pollFirst()` gives `null` on empty. O(q · S). Traps: `k` single moves never end, an `int` `k` is cut, and `k % 0` crashes.

**Reduce the rotation by the size the queue has right now, check for an empty queue before you divide, and let the deque do the moves at its 2 ends.**
