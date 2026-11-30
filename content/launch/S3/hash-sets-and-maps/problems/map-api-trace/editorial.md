## Problem

**Run `q` commands on a register that links item names to packet counts: `set`, `get`, `del`, `inc` and `size`. Print the answer of every command that answers.**

```
Input:
8
set chai 12
get chai
get samosa
inc samosa
inc chai
size
del vada
get samosa

Output:
12
MISSING
1
13
2
MISSING
1
```

`set chai 12` prints nothing. `get chai` prints 12. `samosa` is not on the register, so `get samosa` prints `MISSING`. `inc samosa` puts samosa on with 0 packets and adds 1, so it prints 1. `inc chai` prints 13. The register has 2 items. `vada` was never there, so `del vada` prints `MISSING`. Finally samosa has 1 packet.

## Understand The Problem

Let's not jump to code. This problem is a drill on the 5 basic operations of a map. The logic is simple. The traps are in the details of how C++ and Java behave when a key is **missing**. So first, let's be exact about each command.

- **`set k v`** writes the value. If `k` is already there, the old value is replaced, not added to. It prints nothing.
- **`get k`** only looks. It prints the value, or `MISSING`. It must **not** put `k` on the register.
- **`del k`** removes `k` if it is there and prints `OK`. If `k` is not there, it changes nothing and prints `MISSING`.
- **`inc k`** adds 1. If `k` is missing, it first puts `k` on with 0, so the new value is 1. It prints the new value.
- **`size`** prints how many items are on the register right now.

So exactly 2 commands may add a key: `set` and `inc`. Exactly 1 command removes a key: `del`. The other 2, `get` and `size`, never change the register.

The shape of the solution, before we know it:

```
register = empty map
for each command: do it on the map, and if it answers, save the answer -> print all answers
```

> **Note:** A map answers 3 questions fast: is this key here, what is its value, and how many keys are there. A hash map answers each of them in O(1) time on average.

### Questions about the input

- How many commands? **From 1 to 4 · 10^4.**
- What is a name? **1 to 8 lowercase letters.**
- What values does `set` use? **From 1 to 10^9.** So a value of 0 never comes from `set`. Remember this. It makes one of the traps hide well.
- Can a value grow past an `int`? The largest start is 10^9, and each `inc` adds 1. With at most 4 · 10^4 commands, a value stays below 10^9 + 4 · 10^4 = 1,000,040,000. An `int` holds up to 2,147,483,647, so `int` is enough in C++ and Java.

### Questions about the output

- How many lines? **1 for each `get`, `del`, `inc` and `size`.** `set` prints nothing.
- Can the output be empty? **No.** At least 1 command is not `set`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's run a few command lists by hand, with the register written as a small table.

**Example 1:** the 8 commands above → `12`, `MISSING`, `1`, `13`, `2`, `MISSING`, `1`.

**Why this example?** It uses every command. It has `inc` on a missing key, which must create the key with 0 first. It has `del` on a key that was never there. And it checks `size` after an `inc` added a new item.

**Example 2:**

```
get poha
size
del poha
set poha 5
del poha
size
```

→ `MISSING`, `0`, `MISSING`, `OK`, `0`.

**Why this example?** The first `get` asks about a missing key. A correct `get` leaves the register empty, so `size` prints 0 and the first `del` prints `MISSING`. Any `get` that quietly adds the key would print 1 and `OK` there instead.

**Example 3:** `set idli 3`, `set idli 9`, `get idli`, `inc idli`, `size` → `9`, `10`, `1`.

**Why this example?** A second `set` on the same name replaces the value. It does not add a second item, so `size` is 1, not 2.

What did we do by hand? For each command we found the name in the table, or found that it was not there. Then we read, wrote or crossed out 1 row. The only slow part is the finding. A map does that in O(1) on average.

Observations:

- **Every command touches at most 1 key.** So the whole problem is `q` map operations.
- **"Is the key here?" must be asked without changing the map.** This is the heart of the problem.
- **`inc` is "add 1, starting from 0".** That is the classic counting step from earlier problems.

### Brute force

The plain way keeps the register as a list of pairs (name, packets). For each command, it searches the list from the start.

```
pairs = empty list
for each command:
    i = position of k in pairs, or -1
    set: if i < 0 append (k, v) else pairs[i].value = v
    get: print MISSING if i < 0 else pairs[i].value
    del: if i < 0 print MISSING else remove pairs[i], print OK
    inc: if i < 0 append (k, 0); add 1; print the value
    size: print length of pairs
```

This is clearly correct. The list holds exactly the names on the register, and each command does exactly what the statement says.

But the search walks the whole list. When the commands touch many different names, the list grows to about 4 · 10^4 pairs, and each search costs up to that much. In all that is up to about 8 · 10^8 steps. It is a fine checker for small tests.

### Optimal

Replace the list with a hash map from name to packets. Each command becomes 1 or 2 map operations. Here is the table for C++ (`unordered_map<string, int> m`) and Java (`HashMap<String, Integer> m`).

| Command | C++ | Java |
| --- | --- | --- |
| `set k v` | `m[k] = v` | `m.put(k, v)` |
| `get k` | `auto it = m.find(k)`; missing if `it == m.end()` | `Integer x = m.get(k)`; missing if `x == null` |
| `del k` | `m.erase(k)` returns 1 or 0 | `m.remove(k)` returns the old value or `null` |
| `inc k` | `++m[k]` | `m.merge(k, 1, Integer::sum)` |
| `size` | `m.size()` | `m.size()` |

Let's walk Example 1 with the map:

- `set chai 12` → {chai: 12}.
- `get chai` → found, print 12.
- `get samosa` → not found, print `MISSING`. The map is still {chai: 12}.
- `inc samosa` → not found, so it starts at 0 and becomes 1. {chai: 12, samosa: 1}. Print 1.
- `inc chai` → 13. Print 13.
- `size` → 2.
- `del vada` → nothing to remove, print `MISSING`.
- `get samosa` → print 1.

7 lines, exactly the expected output.

And Example 3, which is about replacing:

- `set idli 3` → {idli: 3}.
- `set idli 9` → the key is already there, so `m[k] = v` overwrites it. {idli: 9}. Still 1 key.
- `get idli` → print 9.
- `inc idli` → 10. Print 10.
- `size` → 1.

In C++ `m[k] = v` and in Java `m.put(k, v)` both replace the old value. Neither keeps 2 entries for 1 key, because a map holds each key at most once. That is the difference between a map and a list of pairs, where a careless `append` would add a second idli row.

How does a hash map find a name so fast? It turns the name into a number, the hash, and uses that number to pick 1 of many small buckets. Only the few names in that bucket are compared with the one we want. When the hash spreads the names well, a bucket holds about 1 name, so each command costs O(1) on average. Our names are short random strings, so this is the normal case here.

Now the tempting wrong turns. Each of them is a real habit that works in many other programs.

**Wrong turn 1: reading with `m[k]` in C++.** `m[k]` looks like a read. It is short, and it returns 0 for a missing key. Since every value from `set` is at least 1, and `inc` always gives at least 1, a 0 can only mean "missing". So someone writes:

```cpp
int v = m[k];
out += (v == 0 ? "MISSING" : to_string(v)) + "\n";
```

The line it prints is even right. **But this gives the wrong answer!** `operator[]` on a missing key **inserts** it with the value 0 before it returns. Run Example 2: `get poha` prints `MISSING`, but now the map is {poha: 0}. `size` prints 1 instead of 0. `del poha` finds the key and prints `OK` instead of `MISSING`. 2 wrong lines from 1 harmless-looking read.

The fix is to read with `find` or `count`. They never insert. `m.find(k)` returns an iterator, and `m.end()` means "not here". `m.count(k)` returns 1 or 0.

```cpp
auto it = m.find(k);
if (it == m.end()) out += "MISSING\n";
else out += to_string(it->second) + "\n";
```

Why `find` and not `count` followed by `m[k]`? Both are correct, because `m[k]` on a key that is surely there inserts nothing. But that searches the map 2 times. `find` searches once and hands you the entry: `it->first` is the name and `it->second` is the value. In C++20 there is also `m.contains(k)`, which reads even more clearly than `count`.

Let's put the 2 versions side by side on Example 2. The table shows the map after each command.

| Command | Correct map | Printed | Map with `m[k]` read | Printed |
| --- | --- | --- | --- | --- |
| `get poha` | {} | MISSING | {poha: 0} | MISSING |
| `size` | {} | 0 | {poha: 0} | 1 |
| `del poha` | {} | MISSING | {} | OK |
| `set poha 5` | {poha: 5} | | {poha: 5} | |
| `del poha` | {} | OK | {} | OK |
| `size` | {} | 0 | {} | 0 |

The damage appears 1 command after the bad read, and it disappears again after the `del`. Bugs like this are hard to find by staring at the output, so the habit of reading with `find` is worth more than any debugging trick.

> **Note:** In C++, `m[k]` means "the value of `k`, creating it with 0 if needed". It is right for `set` and `inc`. For a lookup, use `find` or `count`.

**Wrong turn 2: `del` that always prints `OK`.** In Python, `store.pop(k, None)` removes a key and does not fail when the key is missing. So it is tempting to print `OK` after it in every case. Example 1 catches it: `del vada` must print `MISSING`. The answer depends on whether the key was there, so we must check. In C++, `m.erase(k)` returns how many keys it removed, 1 or 0. In Java, `m.remove(k)` returns the old value, or `null` if there was none. In Python, `pop(k, None)` returns `None` for a missing key. Each tells us which line to print.

**Wrong turn 3: `m.get(k) + 1` in Java.** For a missing key, `HashMap.get` returns `null`. The map holds `Integer` objects, and `+ 1` needs an `int`, so Java **unboxes** the `Integer`. Unboxing `null` throws a `NullPointerException`, and the program crashes. In Example 1, `inc samosa` is the first `inc` on a missing key, so the program dies there and prints nothing at all. It is a runtime error, not a wrong answer. Use one of these instead:

```java
m.merge(k, 1, Integer::sum);          // puts 1 if missing, else old + 1, returns the new value
m.put(k, m.getOrDefault(k, 0) + 1);   // the same in 2 steps
```

> **Note:** In Java, `HashMap.get` returns `null` for a missing key. Never do arithmetic on it directly. Use `getOrDefault`, `merge`, or check for `null` first.

There is one more Java detail. Values are `Integer` objects, so never compare 2 of them with `==`. That compares references, and it fails for values outside -128 to 127. We never compare values here, but `x == null` is fine: it asks whether there is an object at all.

What about `m.containsKey(k)` followed by `m.get(k)`? It is correct, and many people write it first. But it searches the map 2 times. Since our values are never `null`, a single `get` already tells both things: `null` means missing, anything else is the value. The same goes for `del`: a single `remove` both removes and tells us whether something was there.

**Why is the method correct?** At every moment, the map holds exactly the names on the register, each with its packets. `set` and `inc` add or update 1 key, `del` removes at most 1 key, and `get` and `size` change nothing, because we read with `find` and `get`. So after each command the map matches the register, and each printed line is read from that matching map.

**Python and JavaScript.** Python uses a `dict`: `store.get(k)` returns `None` for a missing key and never adds it. `store.get(k, 0) + 1` is the `inc`. JavaScript uses a `Map`: `has`, `get`, `set` and `delete`, where `delete` returns `true` or `false`, and `size` is a property, not a method. The C reference builds a small hash table with chains. A deleted key stays in its chain but is marked dead, and a later `set` or `inc` brings it back to life.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does `get` read with `find` (C++) or `get` and a `null` check (Java), so it never adds a key?
- Does `del` print `OK` only when a key was really removed?
- Does `inc` start a missing key at 0, so its first answer is 1?
- Does a second `set` replace the value, not add to it?
- Does `set` print nothing?
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java code match command by command. Both read the command word first. `size` has no name after it, so it is handled before reading a name. `set` reads 1 more token, the value. C++ prints `MISSING` when `find` returns `end()`, and uses `erase`'s return value for `del`. Java uses `get` with a `null` check, the return value of `remove`, and `merge` for `inc`. Both compare command words by content: `==` on `std::string` in C++, and `equals` in Java, never `==` on Java strings.

## Testing / Reflection

Let's run the code on 7 commands. We watch the register and the lines being printed.

[[visual:register-dry-run]]

`set roti 4` puts roti on. `get dal` prints `MISSING`, and the register still has 1 item. `inc dal` creates dal with 0 and makes it 1. `inc roti` makes it 5. `del sabzi` prints `MISSING`. `del dal` prints `OK`. `size` prints 1, because only roti is left.

**Time complexity:** each command is O(1) map operations on average, plus the time to hash a name of at most 8 letters. In all, O(q) on average. For q = 4 · 10^4 that is tiny.

**Space complexity:** O(d), where `d` is the number of different names that are on the register at the same time.

Interesting observations:

- **Looking must not change what you look at.** That is the 1 rule behind both the C++ and the Java trap.
- **The return value is the answer.** `erase` in C++, `remove` in Java and `pop` in Python all tell you whether the key was there.
- **A missing key has a different face in each language.** C++ `[]` invents 0, Java `get` returns `null`, Python `d[k]` throws `KeyError`, and JavaScript `get` returns `undefined`.
- **Values from 1 up make the C++ bug hide.** The printed line of `get` is right, and only a later `size` or `del` shows the damage.

How we tested it:

- The brute force, a plain list of pairs, checked every small test.
- Many `get` and `del` on names never set, with `size` in between, catch a C++ read with `[]`.
- `del` on missing names catches `OK` printed every time.
- Many `inc` on new names catch Java's `get(k) + 1`.
- Names set, deleted and set again check that `del` really removes and `inc` restarts at 0.
- Values near 10^9 with many `inc` check that `int` is enough.

Common mistakes:

- Reading with `m[k]` in C++, which inserts the key.
- Printing `OK` for every `del`.
- `m.get(k) + 1` in Java on a missing key.
- Treating a second `set` as "add to the value".
- Printing a line for `set`.
- Comparing Java strings or `Integer` values with `==`.

Related problems in this chapter: `phonebook-lookup` (many lookups that must answer "not found" correctly) and `vote-tally-winner` (counting with `inc`, then reading the counts).

Interview follow-ups:

- **What if `get` must print the items in name order at the end?** Use `map` in C++ or `TreeMap` in Java. Each step is then O(log d), and the keys come out sorted.
- **What if `del` must print the removed value?** In Java, print what `remove` returns. In C++, `find` the key, print `it->second`, then `m.erase(it)`, which removes by iterator without a second search.
- **What if values can be 0?** Then 0 no longer means "missing", and the C++ `[]` bug shows up even in the `get` line. The correct code does not change: it never used 0 as a signal.
- **What if there are 10^9 `inc` commands on 1 item?** The value can pass 2,147,483,647, so use `long long` in C++ and `Long` or `long` in Java.
- **How would you add an `undo` command?** Keep a stack of the changes, each with the key and its old value or "absent", and pop to reverse the last one.

**Revision card:** a hash map; only `set` and `inc` add keys; read with `find` / `count` in C++ and `get` plus a `null` check in Java; `del` answers from the return value of `erase` / `remove`; `inc` with `++m[k]` or `merge`; O(1) per command on average.

**Ask a map a question without changing it: look with find or get, and let only the commands that should add a key add one.**
