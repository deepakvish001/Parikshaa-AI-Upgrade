## Problem

**Type a message key by key. A letter or `_` goes at the end, `<` deletes the last character, and `^` deletes the spaces at the end and then the last word. Print the final message, or `EMPTY`.**

```text
Input                         Output
3                             aaj_canteen_chalo
aaj_mess__^canteen_chaloo<    EMPTY
ok^^                          b
_<<^b
```

In the first SMS the `^` takes away `__` and then `mess`, so `aaj_` is left; `canteen_chaloo` is typed, and `<` takes the last `o`. In the second, `ok` is deleted by the first `^`, and the second `^` finds an empty message. In the third, the space is deleted, two more keys find nothing to delete, and `b` is typed.

## Understand The Problem

This is a revision problem, so before any code let's name the tools. The story has two signals.

The first signal is that **every key works on the end of the message**: typing adds at the end, and both deleting keys remove from the end. The character that came last is the first to go. That is last in, first out: a **stack** of characters.

The second signal is **"one `^` may delete a lot, but the whole call must be `O(len(keys))`"**. A `^` runs a loop that pops many characters. That looks expensive, but each character can be popped only once after it was pushed. That is the **amortized** count from the lesson: add up the pushes and pops over the whole string, not the worst single key.

> **Note:** When a statement says "delete the last ..." for every kind of delete, you never need to touch the middle of the data. A stack, or a string that only changes at its end, is all you need.

Let's break the statement into its **key parts**:

- A letter or `_` is **pushed** at the end.
- `<` **pops one** character, letter or space. On an empty message: **nothing**.
- `^` pops **all spaces at the end** first, then **all letters at the end**, and **stops at a space**, which stays. On an empty message: nothing.
- The output keeps spaces as `_`, and an empty message prints `EMPTY`.

Before any logic, let's write the shape of the function:

```cpp
string typeMessage(keys) {
    // msg: a stack of characters
    // for each key:
    //     '<'  -> pop one, if any
    //     '^'  -> pop spaces at the end, then letters at the end
    //     else -> push the key
    // return msg
}
```

### Questions about the input

- Can a key string start with `<` or `^`? **Yes.** On an empty message they do nothing.
- Can there be many spaces in a row? **Yes.** `^` deletes all of them at the end.
- Can the message start with spaces? **Yes.** A `^` that reaches them stops only at the start.
- How long is a key string? **Up to 800000** keys, and all strings together are at most 800000 keys.
- How many SMS? **Up to 10000.**

### Questions about the output

- One line per SMS? **Yes.**
- What if the message is empty? Print **`EMPTY`**, not a blank line.
- Can the message end with a space? **Yes**, for example after `^`. Print it as `_`.

> **Note:** "The previous space stays" is the detail most people get wrong. After `kal_milte_hain^` the message is `kal_milte_`, with the space after `milte`. That is how a real Ctrl+W works too.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
aaj_mess__^canteen_chaloo<   ->  aaj_canteen_chalo
ok^^                         ->  EMPTY
_<<^b                        ->  b
```

**Why this example?** It is the first sample. The first SMS has a `^` right after two spaces, so the spaces must go before the word. The second has a `^` on an empty message. The third has `<` and `^` on an empty message, and then a letter that must go at position 0, not at some broken position.

```text
kal_milte_hain^   ->  kal_milte_
__a__^            ->  __
abc<<<<^_x        ->  _x
```

**Why this example?** It is the second sample. The first SMS shows that the space **before** the deleted word stays. The second shows that `^` deletes the spaces after `a`, then `a`, and stops at the two spaces in front of it. The third has more backspaces than letters, then `^` on an empty message.

```text
a_b_c^^^^   ->  EMPTY
```

**Why this example?** Each `^` deletes one word. The first takes `c` and leaves `a_b_`. The second deletes the space and `b`, leaving `a_`. The third deletes the space and `a`. The fourth finds nothing. It checks that `^` handles the space at the end before it looks for letters.

Some observations:

- No key ever looks at anything except the **last** character. So the message is a stack, and every key is a few pushes or pops.
- `^` is two `while` loops in a row: pop while the top is a space, then pop while the top is a letter. The second loop stops at a space without popping it.
- The message after any prefix of keys is fixed by those keys. We never need to look ahead.

### Brute force

The direct idea: keep the message as a plain string and rebuild it on every key.

```python
if ch == "<":
    s = s[:-1]
elif ch == "^":
    s = s.rstrip("_")
    cut = s.rfind("_")
    s = s[:cut + 1]
else:
    s = s + ch
```

It is correct, and it is a good judge. `rstrip` deletes the spaces at the end, and `rfind` finds the last space, which is kept. But every `s[:-1]`, `s[:cut + 1]` and `s + ch` makes a **new string**, copying up to the whole message. On a string of 800000 keys that is up to about `800000² / 2`, about `3 · 10^11` character copies. Far too slow.

### Optimal

Let's keep the message as a **stack** of characters: a list in Python, a `string` used with `push_back` and `pop_back` in C++, a `char` array with a `size` counter in Java and C.

- A letter or `_`: push it.
- `<`: if the stack is not empty, pop.
- `^`: while the top is `_`, pop. Then while the stack is not empty and the top is not `_`, pop.

```python
for ch in keys:
    if ch == "<":
        if msg:
            msg.pop()
    elif ch == "^":
        while msg and msg[-1] == "_":
            msg.pop()
        while msg and msg[-1] != "_":
            msg.pop()
    else:
        msg.append(ch)
```

Why is it fast? Count pushes and pops. Each key pushes at most one character. Each pop removes a character that was pushed earlier, and a removed character is gone for good. So the total number of pops over the whole string is at most the number of pushes, which is at most `len(keys)`. The two `while` loops may run long on one `^`, but over the whole call they run at most `len(keys)` times in all. The time is `O(len(keys))`.

Why is it right? Each key does exactly what the statement says, on the end of the message, and the stack's top is the end of the message. The only care is in the order inside `^`: spaces first, then letters, and the checks `msg and ...` before reading `msg[-1]`.

Now let's hand run the first SMS of the first sample, `aaj_mess__^canteen_chaloo<`. We show the stack as a string after the keys that matter:

```text
keys so far          stack (message)        note
aaj_mess__           aaj_mess__             10 pushes
^ (spaces)           aaj_mess               popped 2 spaces
^ (letters)          aaj_                   popped s, s, e, m; stopped at _
canteen_chaloo       aaj_canteen_chaloo     14 pushes
<                    aaj_canteen_chalo      popped o
```

There were 24 pushes and 7 pops: 31 stack steps for 26 keys. The answer is `aaj_canteen_chalo`.

And the second SMS of the second sample, `__a__^`:

```text
keys so far   stack   note
__a__         __a__   5 pushes
^ (spaces)    __a     popped 2 spaces
^ (letters)   __      popped a; stopped at _
```

The answer is `__`. The two spaces in front of `a` stay, because the second loop stops at the first space it meets.

Finally the third SMS of the first sample, `_<<^b`, where most keys find an empty message:

```text
key   stack   note
_     _       push
<             popped the space
<             empty: nothing happens
^             empty: both loops stop at once
b     b       push at position 0
```

The answer is `b`. This short SMS is the one that breaks a backspace without an empty check.

Two other plans come to mind, and both are worse. The first is to **read the keys from the right**, counting how many characters the deleting keys will remove, the way some people solve "backspace" puzzles. For `<` alone that works: keep a counter of pending deletes and skip that many characters. But `^` deletes "back to the previous space", and from the right you cannot know where that space will be until you know which characters survive. The rule depends on the message as it is at that moment, so the left-to-right stack is the natural fit.

The second plan is to keep the message as a **list of words** and delete the last word on `^`. That is neat for `^`, but `<` can cut a word in half or delete a space and **join** two words, and the bookkeeping gets messy fast. One stack of characters handles every key with the same two operations, push and pop.

> **Note:** When you are unsure which tool fits, ask what each operation touches. Here every key touches only the end of the message. That single fact picks the stack.

> **Note:** In C++, `msg.back()` on an empty string is undefined. Always write `!msg.empty() && msg.back() == '_'`, with the empty check first. In Java, the same order protects `msg[size - 1]` from index `-1`.

Now the wrong turns. Each one is a mistake learners really make.

**Wrong turn 1: no space loop in `^`.** Someone writes only "pop while the top is a letter". After `mess__` the top is a space, so the loop stops at once and `^` deletes nothing. The first sample prints `aaj_mess__canteen_chalo`. **Lesson: read every step of the rule. "First the spaces, then the letters" is two loops, in that order.**

**Wrong turn 2: the space in front of the word goes too.** Someone pops one more character after the letters, to "clean up" the space. Then `kal_milte_hain^` gives `kal_milte`, not `kal_milte_`. **Lesson: the statement says the previous space stays. Test a `^` right after a word that has a space in front of it.**

**Wrong turn 3: backspace on an empty message.** Someone writes `size--` without checking `size > 0`. In the third SMS of the first sample, `_<<` makes the size `-1`, and the next letter is written at index `-1`. Java throws `ArrayIndexOutOfBoundsException`; C and C++ write outside the array and may crash or print garbage. **Lesson: every pop needs an empty check, the second rule of the lesson.**

**Wrong turn 4: a blank line for an empty message.** Someone prints the message as it is. When nothing is left, the line is empty, but the statement asks for `EMPTY`. **Lesson: read the output rules for the empty case, and test a key string that deletes everything.**

**Wrong turn 5: rebuilding the string.** Someone uses `s = s[:-1]` or `s.substr(0, s.size() - 1)` for each backspace. Each one copies the whole message, so a long SMS takes quadratic time. **Lesson: when every change is at the end, change the end in place: `pop()` and `pop_back()` are `O(1)`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every letter and `_` pushed? Yes.
- Does `<` check for empty before popping? Yes.
- Does `^` pop the spaces first, then the letters, and stop at a space without popping it? Yes.
- Are both loops guarded by an empty check before reading the top? Yes.
- Does an empty message print `EMPTY`? Yes, in `main`.
- Is anything copied inside the loop? No. We build the output string once, at the end.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. The frames stop after each `<`, after each `^`, and at the end of each SMS. Look at how a single `^` shortens the message a lot, and how `<` and `^` on an empty message change nothing.

[[visual:hostel-sms-dry-run]]

### What is the time complexity?

Each key pushes at most one character, and every pop removes a character that was pushed before. So all pops together are at most the number of keys. The time complexity is `O(len(keys))` per SMS, and `O(total length)` for the whole input. The brute force is `O(len(keys)²)` in the worst case.

### What is the space complexity?

The stack holds at most `len(keys)` characters: `O(len(keys))`.

### Interesting observations

- The stack never needs to be anything more than "a string that changes at its end". In C++ the `string` itself is the stack. That is common: when all changes are at one end, the plain array is the stack.
- `^` is "pop while" twice. It is the same shape as the monotonic stack loop, `while (top is worse) pop`, and the same amortized count proves it is cheap.
- The answer only depends on the keys of one SMS, so the SMS can be handled one by one with a fresh stack each time.
- If `^` deleted the space in front of the word as well, the two loops would become three. Small changes in the rule change the loops, not the tool.
- A key string with only deleting keys always ends as `EMPTY`. A key string with no deleting keys prints itself.
- The final message is always a **subsequence** of the typed characters, in the same order: deletes only ever remove characters, they never move one. That gives a quick check on a hand run: every character you print must appear, in order, in the keys.

### How to test it yourself

Use the brute force as a judge and compare on many small random cases: key strings up to 30 long with lots of `_`, `<` and `^`, so that deletes on an empty message and runs of spaces are common. Add cases where the message starts with spaces, where `^` comes right after spaces, and where everything is deleted. For speed, make one SMS of 800000 keys with long words and a few `^`. If your program is fast on that but slow on 10000 short SMS, look for work you repeat per SMS, such as clearing a big array each time.

### Common mistakes

- `^` without the loop for the spaces at the end.
- `^` that also deletes the space in front of the word.
- Popping or lowering the size on an empty message.
- Reading `msg.back()` or `msg[size - 1]` before the empty check.
- Printing a blank line instead of `EMPTY`.
- Copying the whole message on each key.

### Edge cases our tests check

Keys that start with `<` or `^`; more backspaces than characters; `^` right after a run of spaces; `^` on a word with a space in front of it; messages that start with spaces; messages that end with a space; messages that end empty; strings with no deleting keys at all; and one SMS of 800000 keys with words of thousands of letters.

### Interview follow-ups

- "Add a key that undoes the last delete." Push every deleted character onto a second stack, with a marker for where each delete started, and push them back on undo.
- "The cursor can move left and right." Then changes happen in the middle, and one stack is not enough. Keep two stacks, one for the text left of the cursor and one for the text right of it, so that every key still works at the end of a stack.
- "Words are separated by any of `_`, `,` and `.`." Change the test in the two loops from "is a space" to "is a separator". Nothing else changes.
- "Print the message after every key, not only at the end." The stack is the message, so print it each time; but printing is `O(length)` per key, so agree first on how long the messages can be, or print only its length.
- "Ravi's phone also has a key that deletes the first word." That works at the other end, so the message becomes a deque: letters still go on the back, and the new key pops from the front.
- "Report how many characters each `^` deleted." Count the pops in the two loops and print the count. The total of all those counts is still at most the number of keys.

**Reflection: when every key in a story works on the end of a sequence, the sequence is a stack. A key that deletes "many at once" is a `while` loop of pops, and since each character is pushed once and popped at most once, the whole input costs only its own length.**
