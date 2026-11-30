## Problem

**A line starts with `n` parcels, listed from front to back. Run `q` commands: `in x` adds parcel `x` at the back, `urgent x` adds it at the front, `ship` takes the front parcel, `return` takes the back parcel, and `turn` turns the whole line around. Print every parcel taken (or `EMPTY` if the line is empty), and at the end print the line from front to back, or `EMPTY`.**

```
Input:
3 8
31 52 18
in 60
ship
urgent 9
turn
ship
in 44
return
ship

Output:
31
60
44
18
52 9
```

After `in 60` the line is 31 52 18 60, and `ship` takes 31. Then 9 goes to the front: 9 52 18 60. The turn makes it 60 18 52 9, so the next `ship` takes 60. Parcel 44 joins the back, and `return` takes it right away. The last `ship` takes 18, and 52 9 is left.

## Understand The Problem

This is a revision problem. The statement does not tell us which container to use. Picking it is half of the work, so let's read slowly and list exactly what the line must do.

> **Note:** Before you pick a container, write down every operation the problem needs, and how often it can happen. Here there are 5: add at the back, add at the front, take from the front, take from the back, and turn the whole line. Each one can happen up to 10^5 times.

Break the statement into parts:

- **`in x`** puts parcel `x` at the back of the line. It prints nothing.
- **`urgent x`** puts parcel `x` at the front of the line. It prints nothing.
- **`ship`** takes the front parcel and prints its id. If the line is empty, it prints `EMPTY` and changes nothing.
- **`return`** takes the back parcel and prints its id, or prints `EMPTY` for an empty line.
- **`turn`** turns the line around. The old back is now the front, and the old front is now the back. It prints nothing.
- **The last line** is the whole line from front to back, separated by spaces, or `EMPTY`.

The shape of the solution:

```
line = the n starting parcels, front first
for each command:
    in x     -> add x at the back
    urgent x -> add x at the front
    ship     -> print and remove the front parcel, or print EMPTY
    return   -> print and remove the back parcel, or print EMPTY
    turn     -> front and back swap roles
at the end: print the line from front to back, or EMPTY
```

### Questions about the input

- How many parcels and commands? **1 to 2 · 10^5 parcels at the start, 1 to 10^5 commands.**
- How big are the ids? **1 to 10^9.** That fits in a 32-bit `int`. We never add ids, so there is no overflow to fear.
- Can 2 parcels have the same id? **Yes.** We only print ids, so equal ids are fine.
- Can `turn` come many times in a row? **Yes.** 2 turns in a row bring the line back to how it was.

### Questions about the output

- One line for every `ship` and every `return`, in order, then 1 last line with the whole line. Adds and turns print nothing.
- The word `EMPTY` is used in 2 places: for a take from an empty line, and for the last line when no parcel is left.

## Coming Up With The Solution

Let's run some commands by hand first.

**Example 1:** the sample above → `31`, `60`, `44`, `18`, `52 9`.

**Why this example?** It uses all 5 commands, and the turn comes in the middle. After the turn, `ship` must take from the old back and `in` must add at the old front. A program that forgets the turn prints 9 instead of 60 on the second take.

**Example 2:** line `5`, then `return`, `ship`, `turn`, `return`, `urgent 8`, `in 3` → `5`, `EMPTY`, `EMPTY`, `8 3`.

**Why this example?** The only parcel leaves at once, and then 2 takes find an empty line. Each one must print `EMPTY` and must not crash. A turn of an empty line changes nothing. Then 8 goes to the front and 3 to the back, so the line is 8 3.

**Example 3:** line `1 2 3 4`, then `turn`, `turn`, `turn`, `ship` → `4`, `3 2 1`.

**Why this example?** 3 turns are the same as 1 turn. So `ship` takes 4, the old back, and the last line is printed in the turned order, 3 2 1.

What did our hands do? For `ship` and `return` we only ever touched the 2 ends of the line. For `turn` we did not move a single parcel in our heads. We just started reading the line from the other side. That second idea is the key to this problem.

Observations:

- Every add and every take happens at an end. Nothing is inserted in the middle, and nothing is searched.
- A turn does not change which parcels are in the line, or how they sit next to each other. It only changes which end we call the front.
- So after any number of turns, the line is the same row of parcels, read either left to right or right to left.

### Which tool and why

Now let's choose the container. We compare the candidates by the 5 operations, using what we learned in this module.

| Container | add at back | add at front | take front | take back | turn |
|---|---|---|---|---|---|
| `vector` / `ArrayList` | O(1) | O(n) | O(n) | O(1) | O(n) with `reverse` |
| `stack` | O(1) | not possible | not possible | O(1) | not possible |
| `queue` | O(1) | not possible | O(1) | not possible | not possible |
| `deque` / `ArrayDeque` | O(1) | O(1) | O(1) | O(1) | O(1) with a flag |

A `vector` is fast only at its back. Adding or removing at index 0 shifts every other element by 1 place. A `stack` and a `queue` each give us only 2 of the 4 end operations. Only a **deque** ("double-ended queue") does all 4 in O(1).

The turn is not an operation of any container. We will handle it with 1 extra variable, and we will see why that is enough in the Optimal part.

### Brute force

The most direct program copies the story. Keep the parcels in a plain array with the front at index 0. `in x` appends at the end. `urgent x` inserts at index 0. `ship` removes index 0. `return` removes the last element. `turn` really reverses the array.

```
line = list of the n parcels
in x     -> line.append(x)
urgent x -> line.insert(0, x)       # shifts every parcel
ship     -> line.pop(0)             # shifts every parcel
return   -> line.pop()
turn     -> line.reverse()          # touches every parcel
```

This is clearly correct, because the array always looks exactly like the line. But how much work is it? With 2 · 10^5 parcels, 1 `ship` moves about 2 · 10^5 numbers. 10^5 such commands move about 2 · 10^10 numbers. A turn costs the same. Memory copies are fast, but our C++ version of this (a `vector` with `erase(begin())`) still took about 1.6 seconds on the largest tests, and the limit is 1 second.

It is still useful. On small tests it is so simple that we trust it, and we use it to check the fast program.

Here is the tempting wrong turn. A student sees "the last parcel added is often the first to leave" and reaches for a `stack`. Every add is a `push`, and both `ship` and `return` are `pop`. Let's run it on Example 1. The stack holds 31 52 18, with 18 on top. `in 60` pushes 60. Then `ship` pops the top and prints 60. **But this gives the wrong answer!** The front parcel is 31, and `ship` must print 31. A stack has only 1 open end, and this line is open at both ends.

> **Note:** A `stack` and a `queue` are not weaker deques by accident. In C++, `std::stack` and `std::queue` are built on top of `std::deque`, and they hide the calls they do not allow. If a problem needs both ends, use the deque itself.

### Optimal

Use a deque for the 4 end operations, and 1 integer `flip` for the turn.

`flip = 0` means the left end of the deque is the front of the line. `flip = 1` means the line has been turned an odd number of times, so the right end of the deque is the front. A `turn` does only this: `flip = 1 - flip`. No parcel moves.

Then each command picks an end of the deque:

```
deque d, flip = 0
in x     -> if flip == 0: d.push_back(x)  else: d.push_front(x)
urgent x -> if flip == 0: d.push_front(x) else: d.push_back(x)
ship     -> if empty: EMPTY; else if flip == 0: take from the left, else from the right
return   -> if empty: EMPTY; else if flip == 0: take from the right, else from the left
turn     -> flip = 1 - flip
end      -> print d left to right if flip == 0, right to left if flip == 1
```

Why is this correct? We keep 1 rule true after every command: "reading the deque from the left when `flip = 0`, or from the right when `flip = 1`, gives the line from front to back". At the start `flip = 0` and the deque holds the parcels in order, so the rule holds. A turn reverses the real line, and changing `flip` reverses the reading direction, so the rule still holds. For the other 4 commands, the code chooses exactly the end of the deque that the rule says is the front or the back. So the rule holds after every command, and the last line, read the same way, is the real line.

Let's check the rule on Example 3. The deque is 1 2 3 4 and never changes, because the 3 turns only change `flip`: from 0 to 1, back to 0, and then to 1 again. With `flip = 1` the front is the right end, so `ship` takes 4 from the right. The deque is now 1 2 3. Read from the right, that is 3 2 1, which is the last line we expected. The brute force did 3 full reversals to reach the same answer. Our program did 3 changes of 1 small number.

A neat way to write the choice is to compare 2 true-or-false values. `in x` with `flip = 0` goes right, and `urgent x` with `flip = 1` also goes right. So "go right" is exactly `(cmd == "in") == (flip == 0)`. In the same way, a take is from the left exactly when `(cmd == "ship") == (flip == 0)`. This removes 4 nested `if`s and with them 4 chances to mix up an end.

Now the 2 main languages.

**C++: `std::deque<int>`.** `push_front(x)` and `push_back(x)` add. `front()` and `back()` read. `pop_front()` and `pop_back()` remove, and they return `void`, so read the parcel first, then pop. Calling `front()`, `back()` or a pop on an empty deque is undefined behaviour. It may crash, or it may print a random number. So check `empty()` before every take. A deque also allows `d[k]` in O(1), so the last line is a loop over `k`, reading `d[k]` or `d[m - 1 - k]`.

**Java: `ArrayDeque<Integer>`.** `addFirst(x)` and `addLast(x)` add. `pollFirst()` and `pollLast()` remove and return the parcel, or `null` if the deque is empty. To print the line, `iterator()` goes from first to last, and `descendingIterator()` goes from last to first. That second one is exactly what `flip = 1` needs.

> **Note:** Java's `ArrayDeque` has 2 ways to take from each end. `pollFirst()` and `pollLast()` return `null` on an empty deque. `removeFirst()` and `removeLast()` throw `NoSuchElementException`. On Example 2, a program with `removeFirst()` crashes at the second command, which is a runtime error. Use `poll` and check for `null`.

> **Note:** `ArrayDeque` never stores `null`: `addFirst(null)` throws a `NullPointerException`. This is why `null` from `pollFirst()` can safely mean "empty". A real parcel is never `null`.

There is one more wrong turn, and it is a quiet one. A student uses the right container, a deque, but writes `turn` as `reverse(d.begin(), d.end())`. Every answer is right. But each turn touches every parcel. A test with 10^5 parcels and 10^5 turns makes 10^10 swaps, and that program ran for about 6 seconds on our machine. The flag does the same job in O(1).

**Python: `collections.deque`.** `append` and `appendleft` add, and `pop` and `popleft` take. An empty deque is false in an `if`, so `if not line` is the empty check. `reversed(line)` walks it from the right at the end.

**JavaScript and C.** Neither has a deque. `shift()` and `unshift()` on a JavaScript array move every element, just like `vector::erase(begin())`. So both keep an array of `n + 2q + 2` slots, start the parcels in the middle, and move 2 indexes, `head` and `tail`. The line can grow by at most `q` at each end, so the array never overflows.

## Writing The Solution

Sanity checks first:

- Does `turn` only change `flip`, and never move a parcel?
- With `flip = 1`, does `ship` take from the right end and `in x` add at the left end?
- Does a take from an empty line print `EMPTY`, with no crash?
- Is the last line read in the direction that `flip` says, and is it `EMPTY` for an empty line?
- Is all output collected in 1 string and printed once?

[[code-tabs]]

The C++ and Java programs have the same loop. Read the command. For `in` and `urgent`, read the id and pick the end with the compare-2-booleans trick. For `turn`, change `flip`. For a take, check for an empty line first, then pick the end in the same way. C++ reads with `cin` after `ios::sync_with_stdio(false)` and collects the output in 1 `string`. Java reads bytes through a `DataInputStream` and collects the output in a `StringBuilder`, printed once. Python and JavaScript read the whole input at once and join the output lines at the end.

## Testing / Reflection

Let's run the code on Example 1 and watch the deque, `flip` and the output.

[[visual:parcel-counter-mix-dry-run]]

The deque starts as 31 52 18 with `flip = 0`. `in 60` goes to the right end. `ship` takes 31 from the left end. `urgent 9` goes to the left end: 9 52 18 60. Then `turn` sets `flip = 1`, and nothing moves. Now the front is the right end, so `ship` takes 60 from the right. `in 44` must go to the back, which is now the left end: 44 9 52 18. `return` takes the back, the left end, so it prints 44. The last `ship` takes 18 from the right. The deque is 9 52, and with `flip = 1` we read it from the right: 52 9.

**Time complexity:** O(n + q). Each command is O(1), and the last line prints at most n + q parcels. The brute force was O(q · (n + q)).

**Space complexity:** O(n + q) for the deque.

Interesting observations:

- **A turn is a change of view, not a change of data.** When an operation only changes how we read a structure, a flag often replaces the work.
- **A deque does the work of a stack and a queue at once.** Use 1 end only, and it is a stack. Add at 1 end and take at the other, and it is a queue.
- **The compare-2-booleans trick halves the cases.** "Right end" is the same question for `in` without a turn and for `urgent` after a turn, so 1 comparison answers both.

How we tested it:

- The brute force, with a real `reverse` on every turn, checked every small test.
- Tests where takes are 4 times as common as adds keep the line empty often, so they catch a missing empty check.
- Tests with only `ship`, or with 1 turn followed by many `in` and `return`, catch the `vector` with `erase(begin())`.
- A test with 10^5 turns in a row catches the real `reverse`.
- A test where every id is 7 checks that the program counts takes and `EMPTY` lines right, even when the ids give no clue.

Common mistakes:

- Using a stack or a queue, so 1 of the ends is missing.
- Using `vector::erase(begin())`, `insert(begin(), x)`, a Python list's `pop(0)` or JavaScript's `shift`: correct, but O(n) each.
- Reversing the container on every `turn`.
- Calling `removeFirst()` or `removeLast()` in Java, or `front()` on an empty `std::deque`, without an empty check.
- Printing the last line from the left even when `flip = 1`.

Related problems in this chapter: `nearest-free-desk` (another "which container?" question, where the answer is a sorted set) and `min-first-dispatch` (where the right tool is a priority queue, not a deque).

Interview follow-ups:

- **What if we also need the parcel at position k from the front?** C++ `deque` allows `d[k]` in O(1): it is `d[k]` when `flip = 0`, and `d[m - 1 - k]` when `flip = 1`. Java's `ArrayDeque` has no index access, so you would write your own circular array with a head index.
- **What if only part of the line is turned, say the first k parcels?** A flag cannot do that. You would need a structure that can split and join a sequence, such as a treap with a "reversed" mark. That is a much later topic.

**Revision card:** adds and takes at both ends are a deque. A turn is 1 flag: `flip = 1 - flip`, and every end choice reads that flag. C++ `std::deque`: `push_front` / `push_back`, read `front()` / `back()` and then pop, after an `empty()` check. Java `ArrayDeque`: `addFirst` / `addLast`, `pollFirst` / `pollLast` with a `null` check, and `descendingIterator()` to print a turned line. A stack is WA, `removeFirst()` on an empty deque is RE, and `erase(begin())` or a real `reverse` per turn is TLE.

**List the operations first; the container that does all of them in O(1) is your answer, and anything it cannot do may only need a flag.**
