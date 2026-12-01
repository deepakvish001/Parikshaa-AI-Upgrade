## Problem

**Replay up to 500000 keys on a text that starts empty: a lowercase letter is typed at the cursor; `L`, `R` move the cursor; `B` erases the letter left of it, `D` the letter right of it; `H` jumps to the start and `E` to the end. A key with nothing to act on does nothing. Print the final text, or `EMPTY`.**

```
Input:
11
cahiLLLDRaE

Output:
chai
```

Dadi typed `cahi`, walked the cursor back to just after the `c`, deleted the `a`, stepped over the `h`, typed the missing `a`, and jumped to the end.

## Understand The Problem

This is the classic "editor with a cursor" simulation. The rules are short, but each key has a special case at 1 end of the text, and the limits are large enough that the obvious data structure is too slow. So 2 things decide this problem: a complete checklist, and the right state.

In our own words: Kabir recorded every key his grandmother pressed while learning to type. We must replay the keys and show the text she ended with.

**Checklist from the statement.** 1 line per key, with what it does at the ends:

1. **A letter.** Insert it just left of the cursor's position, so the cursor ends up right after it.
2. **`L`.** Move the cursor 1 place left. At the start: nothing.
3. **`R`.** Move the cursor 1 place right. At the end: nothing.
4. **`B`.** Erase the letter just left of the cursor; the cursor stays between the same neighbours. At the start: nothing.
5. **`D`.** Erase the letter just right of the cursor. At the end: nothing.
6. **`H`.** Jump to the start of the text.
7. **`E`.** Jump to the end of the text.
8. **Output.** The final text, or `EMPTY` if it has no letters.

Read rules 2 to 5 again: 4 of the 7 keys have an "at the end, nothing" case. A program that forgets 1 of them may crash, or quietly erase the wrong letter. Rules 6 and 7 look trivial, but they decide which data structure works.

**State.** We need the letters in order and the position of the cursor. The question is how to store them so that every key is cheap. We will try 3 answers below.

The limits:

- Up to 500000 keys, so up to 500000 letters in the text.
- 1 second for C++. So we want `O(1)` work per key, or close to it. `O(k)` per key would mean up to 500000 · 500000 = 2.5·10^11 steps.

> **Note:** In an editor simulation, write down for every key what happens at the start and at the end of the text. Those "nothing happens" cases are exactly where wrong solutions crash.

The shape of the solution:

```
empty text, cursor at start -> for each key: apply its rule (with the end checks) -> print text or EMPTY
```

## Coming Up With The Solution

Let's replay the samples by hand. We write the cursor as `|`.

**Example 1:** keys `cahiLLLDRaE`.

**Why this example?** It uses typing in the middle, moving left 3 times, a `D`, an `R` and an `E`: the cursor ends up in a very different place from where letters were typed.

```
c a h i   cahi|
L         cah|i
L         ca|hi
L         c|ahi
D         c|hi      (the a right of the cursor is erased)
R         ch|i
a         cha|i     (typed in the middle)
E         chai|
```

The answer is `chai`.

**Example 2:** keys `BHabBBBDLR`.

**Why this example?** It presses keys where they have nothing to act on. The first `B` comes on an empty text: nothing. `H` on an empty text: nothing. Then `ab|`. `B`, `B` erase both letters. The third `B` is at the start: nothing. `D`, `L`, `R` also have nothing to act on. The text is empty, so we print `EMPTY`. A program that does not check the start before `B` crashes on the very first key.

**Example 3:** keys `dalHEchawalHDDD`.

**Why this example?** It is about `H` and `E`. After `dal|`, `H` gives `|dal` and `E` gives `dal|` again, so `chawal` is typed at the end: `dalchawal|`. Then `H` gives `|dalchawal`, and 3 `D` keys erase `d`, `a`, `l`. The answer is `chawal`. Now trace a program with `H` and `E` swapped. After `dal|`, its `H` jumps to the end (the cursor is already there) and its `E` jumps to the start, so `chawal` is typed at the front: `chawal|dal`. Its next `H` jumps to the end, `chawaldal|`, and the 3 `D` keys find nothing to the right. It prints `chawaldal`. 1 sample, and the swap is caught.

**Corner cases**, written before coding:

- `B` and `L` at the start; `R` and `D` at the end; all 4 on an empty text.
- `H` or `E` 2 times in a row.
- Erasing every letter: print `EMPTY`.
- Typing at the start, in the middle and at the end in 1 test.

### Brute force

Store the text as a string and the cursor as an index `cur` from 0 to the length. Then each rule is 1 line of slicing:

```
letter x: text = text[:cur] + x + text[cur:]; cur += 1
L: cur = max(0, cur - 1)
R: cur = min(len(text), cur + 1)
B: if cur > 0: text = text[:cur-1] + text[cur:]; cur -= 1
D: if cur < len(text): text = text[:cur] + text[cur+1:]
H: cur = 0
E: cur = len(text)
```

It is plainly correct, and the `max`, `min` and `if` checks are exactly rules 2 to 5. But every letter and every erase builds a new string: `O(length)` per key. For 500000 keys that is about 10^11 character copies. We keep it as the checker.

A `vector<char>` or `std::string` with `insert` at the cursor is the same idea with less copying: only the letters right of the cursor move. That is still `O(length)` per key in the worst case. On our test where Dadi types 250000 letters, presses `H`, and types 250000 more letters at the front, the C++ `string::insert` version takes more than 1 second, and a Python list with `insert` takes about 20 seconds. The memory moves are fast, but there are about 9·10^10 of them.

### Optimal

**First idea: 2 stacks.** Split the text at the cursor. `left` holds the letters before the cursor, in order, with the nearest on top. `right` holds the letters after the cursor, with the nearest on top. Then:

- letter: push on `left`. `B`: pop `left`. `D`: pop `right`.
- `L`: move 1 letter from `left` to `right`. `R`: the other way.

All `O(1)`. This is a big step forward. But look at rules 6 and 7. `H` must move **every** letter from `left` to `right`, and `E` the other way. That is `O(length)`. A log that types 250000 letters and then presses `H`, `E`, `H`, `E`, ... 250000 times moves about 6·10^10 letters, and the program runs out of time on exactly that test. The 2-stack idea is perfect for an editor without `H` and `E`, and it is worth knowing, but our statement has them.

**What we need.** Insert next to the cursor in `O(1)`, erase next to the cursor in `O(1)`, step 1 place in `O(1)`, and jump to either end in `O(1)`. A **doubly linked list** does all 4, as long as we can find both ends at once.

**The list, in arrays.** Give every typed letter a new node number 1, 2, 3, and so on, in the order typed. Keep 3 arrays:

- `ch[x]`: the letter of node `x`
- `nxt[x]`: the node after `x`
- `prv[x]`: the node before `x`

**The sentinel.** Add 1 extra node, number 0, that holds no letter. It sits before the first letter **and** after the last one, so the list is a ring: `nxt[0]` is the first letter, and `prv[0]` is the last letter. An empty text is just node 0 pointing to itself. The sentinel removes almost every special case: there is always a node before and after any position.

**The cursor.** Store `cur` = the node just left of the cursor. At the start of the text, there is no letter to the left, so `cur = 0`, the sentinel.

Now every rule is 1 or 2 lines, with 2 small helpers:

```
linkAfter(a, x): put x between a and nxt[a]
unlink(x):       connect prv[x] and nxt[x] directly

letter: new node x; linkAfter(cur, x); cur = x
L: if cur != 0: cur = prv[cur]
R: if nxt[cur] != 0: cur = nxt[cur]
B: if cur != 0: unlink(cur); cur = prv[cur]
D: if nxt[cur] != 0: unlink(nxt[cur])
H: cur = 0
E: cur = prv[0]
```

The guards are exactly the "nothing" cases of the checklist: `cur != 0` means "not at the start", and `nxt[cur] != 0` means "not at the end". At the end, walk from `nxt[0]` until you come back to 0, collecting the letters.

Why does `B` set `cur = prv[cur]` after `unlink(cur)`? Because `unlink` does not change the removed node's own `prv`, so `prv[cur]` still names the letter that was before it, which is now just left of the cursor. That is a small trick; if it feels unsafe, save `p = prv[cur]` before the unlink.

Let's watch the arrays on example 1. After `c`, `a`, `h`, `i` the nodes are 1 = `c`, 2 = `a`, 3 = `h`, 4 = `i`, and the ring is 0 → 1 → 2 → 3 → 4 → 0, so `nxt` is `[1, 2, 3, 4, 0]` and `prv` is `[4, 0, 1, 2, 3]`, with `cur = 4`. 3 `L` keys set `cur` to 3, then 2, then 1. `D` unlinks node `nxt[1] = 2`: now `nxt[1] = 3` and `prv[3] = 1`, and the ring is 0 → 1 → 3 → 4 → 0. Node 2 still sits in the arrays with its old links, but nothing points to it any more. `R` sets `cur = nxt[1] = 3`. The letter `a` becomes node 5, linked between 3 and 4, and `cur = 5`. `E` sets `cur = prv[0] = 4`. Walking from `nxt[0]` visits 1, 3, 5, 4: `c`, `h`, `a`, `i`. Notice that no letter ever moved in memory; only a few links changed per key.

Why is it correct? Every operation keeps 1 fact true: walking the ring from `nxt[0]` gives the text in order, and the cursor is right after node `cur`. Typing puts the new node right after `cur` and moves `cur` onto it. `B` removes the node left of the cursor and moves `cur` to its left neighbour. `D` removes the node right of the cursor and leaves `cur`. `L` and `R` step 1 node. `H` and `E` set `cur` to the 2 ends. Each matches its checklist rule, and each is `O(1)`.

**Wrong turn: Backspace at the start.** In the 2-stack version, `B` is `left.pop()`. Without the check, `B` on an empty `left` crashes in Python (`IndexError`), throws in Java, and is undefined in C++ (`pop_back` on an empty `vector`). In the linked list, forgetting `cur != 0` unlinks the sentinel itself and breaks the ring. Sample 2 starts with `B` on purpose.

**Wrong turn: `H` and `E` swapped.** "Home" and "End" are easy to mix up when you code fast, and the program still looks fine on any test that types only at the end. **But this gives the wrong answer!** The trace of example 3 shows it: `chawaldal` instead of `chawal`.

> **Note:** A sentinel node turns "is there a letter before me?" into a simple check against 0, and gives you both ends of the list for free: `nxt[0]` and `prv[0]`. Most linked-list bugs come from the empty list and the ends; the sentinel shrinks them to 2 guards.

**C++ details.** Use `vector<int> nxt, prv` of size `k + 1` and a `vector<char> ch`. Write `linkAfter` and `unlink` as lambdas that capture the vectors by reference. Do not use `std::list` with `new` nodes for 500000 keys if you can avoid it: arrays are faster and simpler to debug, and an iterator to `std::list` works too but needs care with `end()`.

**Java details.** `int[] nxt, prv` and a `char[] ch` as `static` fields, with `static` helper methods. Read the key string with 1 `readLine()`, and build the output in a `StringBuilder`.

**Python details.** 3 lists of size `k + 1`. The loop body is a chain of `if` tests on 1 character; this runs 500000 times well inside the limit.

## Writing The Solution

Check the code against the checklist:

- Rules 2 and 4: are `L` and `B` guarded by `cur != 0`?
- Rules 3 and 5: are `R` and `D` guarded by `nxt[cur] != 0`?
- Rules 6 and 7: is `H` `cur = 0` and `E` `cur = prv[0]`, not the other way round?
- Rule 1: is a new node used for every typed letter, never reused? (Node numbers go up to `k`, so arrays of size `k + 1` are enough.)
- Rule 8: is `EMPTY` printed when `nxt[0] == 0`?

Notice that erased nodes are simply left behind in the arrays. We never reuse them, and we never need to: there are at most `k` letters in all.

[[code-tabs]]

The C++ and Java code keep `nxt`, `prv` and `ch` in arrays, with `linkAfter` and `unlink` as helpers, and handle each key in 1 `if` chain. The Python code is the same, with the helpers as nested functions. All 3 track `size` only for the dry run below; the answer does not need it.

## Testing / Reflection

Let's watch sample 1.

[[visual:cursor-dry-run]]

`c`, `a`, `h`, `i` each add a node, and the cursor moves after `i`: 4 letters. 3 `L` keys walk the cursor back past `i`, `h` and `a`, so it is right after `c`. `D` unlinks the `a` to the right: 3 letters, the cursor still after `c`. `R` steps over `h`. `a` is linked after `h`, the cursor after it: 4 letters again. `E` jumps to `prv[0]`, which is `i`. The walk from `nxt[0]` reads `chai`.

Run all 3 samples first. Then the corner cases:

- `LRBDHE` on the empty text: every key is guarded. `EMPTY`.
- `abcLLLLLx`: the 4th and 5th `L` do nothing, so `x` goes to the front: `xabc`.
- `mangoHDDDD`: 4 deletes from the start leave `o`.

Then the stress test against the slicing brute force:

```
for i in $(seq 1 500); do
  echo "$i 12 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Small mode uses only the letters `a`, `b`, `c`, and half the keys are commands, so the text stays short and the cursor hits both ends all the time. Our code agreed on all 500 seeds.

> **Note:** For the speed tests, think about what each slow idea hates. Typing at the front hurts an array insert; `H`, `E`, `H`, `E` hurts 2 stacks. Our large tests include both.

**Time complexity:** `O(k)`: `O(1)` per key, then 1 walk over the letters.

**Space complexity:** `O(k)` for the 3 arrays.

Interesting observations:

- **The data structure is part of the simulation.** The rules were easy; choosing a state that makes every rule `O(1)` was the real work.
- **2 stacks are great until you need to jump.** For left, right, insert and erase near the cursor, 2 stacks are the simplest answer. `H` and `E` break them.
- **A sentinel gives you both ends.** In a ring with node 0, `nxt[0]` is the first item and `prv[0]` the last.
- **Every "nothing happens" rule is a guard.** 4 keys, 4 guards.

How we tested it:

- The brute force checked every small test.
- Logs that press `H` and `B` often hit Backspace at the start.
- Logs that type, then press `H`, then type at the front stop the array insert.
- Logs that alternate `H` and `E` stop the 2 stacks.
- Sample 3 catches `H` and `E` swapped.

Common mistakes:

- No guard on `B`, `L`, `R` or `D` at the ends.
- `H` and `E` swapped.
- Inserting into an array or a string in the middle.
- Forgetting `EMPTY`.

Related problems in this chapter: `passbook-commands` (another list of commands applied 1 by 1 to a state) and `parking-gate-log` (replaying a log of events in order).

Interview follow-ups:

- **What if we also need "undo the last key"?** Keep a stack of what each key changed (the node linked or unlinked, the old `cur`), and reverse it. Linked lists make this easy, because an unlinked node still remembers its neighbours.
- **What if the editor has many lines and an "up" key?** Then each line is its own list, and the cursor also needs a column; moving up must find the same column in the line above, which needs more than `O(1)` unless you store more.
- **What if we must print the text after every key?** The output alone can be `O(k^2)` letters, so the limits would have to be much smaller.
- **What if there is no `H` or `E`?** Then 2 stacks are the simplest correct answer, and the linked list is not needed.

**Revision card:** doubly linked list in arrays, sentinel node 0 closing the ring, `cur` = node left of the cursor. Type: link after `cur`. `B`: unlink `cur`. `D`: unlink `nxt[cur]`. `H`: `cur = 0`. `E`: `cur = prv[0]`. Guards at both ends.

**Choose the state so that every rule of the simulation is cheap, and turn every "at the end nothing happens" into a guard.**
