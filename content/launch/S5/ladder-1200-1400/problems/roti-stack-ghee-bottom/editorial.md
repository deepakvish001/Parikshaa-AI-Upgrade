## Problem

**A plate is a stack of rotis. `1 x c` puts `c` rotis with `x` grams of ghee each on top. `2` takes the top roti and prints its ghee (or `-1` if the plate is empty). `3 k v` adds `v` grams to each of the bottom `k` rotis (all of them, if fewer). Up to `5 · 10^4` commands and up to `100` rotis per batch, so up to `5 · 10^6` rotis.**

```text
Input      Output
10         8
1 5 2      16
1 8 1      7
3 2 10     16
2          -1
3 9 1
2
1 7 1
2
2
2
```

Two rotis with 5 grams go down, then one with 8. The pour `3 2 10` reaches the two bottom rotis: they have 15 each. The top roti, 8, is served. The pour `3 9 1` asks for 9 rotis but the plate has 2, so both get 1 more: 16 each. One 16 is served, a 7 goes on top and is served, then the last 16, and then the plate is empty: `-1`.

## Understand The Problem

Let's not jump to code. This is a ladder problem, so first we find out what kind of problem it is. The story has a **stack** (top in, top out), and one strange operation that touches the **bottom** of the stack. A stack is fast at the top and slow at the bottom, so that strange operation is where the whole difficulty sits. The question is: how do we make "change the bottom `k`" cheap without walking over `k` rotis?

> **Note:** In an interview, for any "a stack plus a bulk update" design question, ask three things first: "does the bulk update touch the top or the bottom?", "what happens when `k` is bigger than the stack?" and "do I need the value of every element at any time, or only when it leaves?". Here: the bottom; everything gets it; only when it leaves. The last answer is the key that makes a lazy method possible.

Let's break the statement into its **key parts**:

- The plate is a **stack**. `1 x c` pushes `c` rotis, all with ghee `x`.
- `2` **pops** the top roti and prints its ghee. On an empty plate it prints `-1` and changes nothing.
- `3 k v` adds `v` to the **bottom** `min(k, size)` rotis. On an empty plate it does nothing.
- We print a value **only when a roti leaves** the plate.
- The ghee of one roti can reach `10^6 + 5 · 10^4 · 10^6`, about `5 · 10^10`: **64 bits**.

Before any logic, let's write the shape of the class we will fill in:

```python
class RotiPlate:
    def push(self, x, c):
        # put c rotis with x grams each on top
        ...

    def pour(self, k, v):
        # every roti among the bottom min(k, size) gets v more grams
        ...

    def serve(self):
        # remove the top roti and return its ghee, or -1 if the plate is empty
        ...
```

We do not know what goes inside yet. But we know the operations, the output and the size.

### Questions about the input

- How many commands? **1 to `5 · 10^4`.**
- How many rotis in one batch? **1 to `100`.** So the plate can hold up to `5 · 10^6` rotis.
- How big are `x` and `v`? **1 to `10^6` grams.**
- How big is `k`? **1 to `10^7`**, so it can be far bigger than the plate.
- Is there always a serve? **Yes**, at least one, so there is at least one line of output.

### Questions about the method

- May we add `v` to each of the bottom `k` rotis directly? **It is correct, but slow.** One pour can touch `5 · 10^6` rotis, and there can be `2.5 · 10^4` pours: over `10^10` additions.
- Do we ever need the ghee of a roti that is still on the plate? **No.** We only print a roti's ghee at the moment it leaves, and it always leaves from the top.
- So can we write a **note** for a pour instead of doing it, and settle the note later? **Yes.** That is the whole idea: a lazy note that moves down the stack as the top rotis leave.

### Questions about the output

- When do we print? **Only on `2`.** One line per serve.
- What do we print for an empty plate? **`-1`.**
- How big can a printed value be? About `5 · 10^10`. **64 bits.**

### Which tool and why

The clue was "a stack, and an update that hits the bottom `k` elements". A stack can only look at its top cheaply, so we never walk down. Instead we leave a **lazy note** at one place, the highest roti the pour reaches, meaning "everything from here down owes `v`". When the top roti leaves, it reads its note and **passes it down** to the roti below it, because the note also covers that roti. Each operation does a constant amount of work. This is an **amortized / lazy stack**: the same trick that segment trees call lazy propagation, in its simplest form. A heap, a queue or a sorted structure would not help, because the order of the rotis is fixed by the stack and never changes.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
1 1 1, 1 2 1, 3 1 100, 2, 2          ->  2 101
```

**Why this example?** It is close to the second sample. The pour reaches only the bottom roti. The top roti `2` must come out with no ghee added, and the bottom roti `1` must come out with `101`. If we pour on the top `k` instead of the bottom `k` (a very common slip with stacks), we print `102 1`.

```text
1 5 2, 1 8 1, 3 2 10, 2, 2, 2        ->  8 15 15
```

**Why this example?** The note for the pour sits on the second roti from the bottom (height 1). The top roti, 8, is not covered: it comes out as 8. The next roti, at height 1, has the note: 15. The last roti, at height 0, is also covered by that same note, but the note was written at height 1, not at height 0. If we forget to **pass the note down** when the roti at height 1 leaves, the bottom roti comes out as 5 instead of 15.

```text
3 3 5, 1 1 1, 2                      ->  1
```

**Why this example?** A pour on an empty plate does nothing. It must not be saved for rotis that come later. A solution that writes the note at index `k − 1` without checking the size writes outside the plate here, or worse, makes a later roti too rich.

```text
1 4 3, 3 10 2, 2, 2, 2, 2            ->  6 6 6 -1
```

**Why this example?** The pour asks for 10 rotis but the plate has only 3. All of them get the ghee. A solution that skips a pour that is "too deep" prints `4 4 4 -1`. The last serve finds the plate empty and prints `-1`.

Let's write down what we notice:

- A pour on the bottom `k` rotis is a pour on **"height `idx` and everything below it"**, with `idx = min(k, size) − 1`.
- So we can keep, for every height `i`, a number `add[i]`: "every roti at height `i` or below still owes `add[i]` grams".
- The ghee owed to a roti at height `i` is then the sum of `add[j]` for all `j ≥ i` up to the top.
- A roti only leaves when it is at the **top**. At that moment, the only `j ≥ i` is `i` itself. So its owed ghee is just `add[top]`.
- When it leaves, its note still applies to everything below it, so we add `add[top]` to `add[top − 1]`.

### Why the note goes at the top of the covered part, not at the bottom

A natural question: why do we write the note at height `idx`, the **highest** covered roti, and not at height 0? Think about which rotis must see it. The covered rotis are heights `0` to `idx`. The rotis above `idx` must **not** see it. Our rule says a roti sees every note from its own height up to the top. A note at height `idx` is seen by heights `0` to `idx` and by nobody above: exactly right. A note at height 0 would be seen only by the roti at height 0, and the other covered rotis would miss it. So "a roti sees the notes at its height and above" forces the note to sit at the highest covered height.

This also explains the pass-down step. When the roti at height `t` leaves, heights `0` to `t − 1` still need its note, and the highest of them is `t − 1`. So the note moves to `t − 1`, and the rule "the note sits at the highest roti it covers" stays true.

### Watching a note travel down

Let's follow one note through several serves. Put down 4 rotis with 1 gram each, pour `3 3 5`, and then serve 4 times.

```text
after 1 1 4      val 1 1 1 1     add 0 0 0 0
after 3 3 5      val 1 1 1 1     add 0 0 5 0      note at height 2
serve            prints 1 + 0 = 1                  add 0 0 5
serve            prints 1 + 5 = 6                  add 0 5        note moved to height 1
serve            prints 1 + 5 = 6                  add 5          note moved to height 0
serve            prints 1 + 5 = 6                  (empty)
```

The top roti was not covered and came out with 1. Each of the three covered rotis came out with 6, and the note walked down one height per serve. No step ever touched more than two cells of `add`.

### Brute force

The first correct idea follows the story: keep the real ghee of every roti, and on a pour walk over the bottom rotis.

```python
def pour(self, k, v):
    for i in range(min(k, len(self.st))):
        self.st[i] += v               # walk over the bottom rotis one by one
```

It is clearly correct. But a pour costs `min(k, size)` steps. With `2.5 · 10^4` batches of 100 rotis, the plate holds `2.5 · 10^6` rotis, and `2.5 · 10^4` pours that reach the whole plate cost over `6 · 10^10` additions. That is our **wrong turn**: in a stack, any operation that walks from the bottom is a sign that we are using the stack against its nature. The lesson: if the value is only read at the top, do the work only at the top.

### Optimal

Keep two arrays, `val` and `add`, as tall as the plate:

- `val[i]`: the ghee the roti at height `i` had when it was put down;
- `add[i]`: the note "every roti at height `i` or lower still owes `add[i]` grams".

The three operations:

```text
push(x, c):  repeat c times: val.append(x), add.append(0)
pour(k, v):  idx = min(k, size) - 1
             if idx >= 0: add[idx] += v          # one note, at the highest roti it reaches
serve():     if size == 0: return -1
             t = size - 1
             ans = val[t] + add[t]               # the top roti's note is all it is owed
             if t > 0: add[t - 1] += add[t]       # the note still covers everything below
             remove the top from val and add
             return ans
```

Why is `val[t] + add[t]` the right ghee? Let's state the **invariant**: for every roti on the plate at height `i`, its true ghee is `val[i]` plus the sum of `add[j]` over all heights `j` from `i` to the top.

- **At the start** the plate is empty: nothing to check.
- **push**: the new roti gets `add = 0` and its true ghee is `x = val`. The rotis below gain a new `j` with `add[j] = 0` in their sum: nothing changes for them.
- **pour**: adding `v` to `add[idx]` adds `v` to the sum of every roti at height `≤ idx`, which are exactly the bottom `idx + 1 = min(k, size)` rotis. Rotis above `idx` do not include `j = idx` in their sum. Correct.
- **serve**: the top roti at height `t` has only `j = t` in its sum, so its true ghee is `val[t] + add[t]`. After it leaves, every roti at height `i < t` loses `add[t]` from its sum; adding `add[t]` into `add[t − 1]` gives it back, because every such `i` has `t − 1` in its range.

So the invariant holds after every operation, and every printed value is the true ghee.

Let's run the first sample by hand, from index 0. Heights are counted from the bottom.

| command | val | add | printed |
|---|---|---|---|
| `1 5 2` | 5 5 | 0 0 | |
| `1 8 1` | 5 5 8 | 0 0 0 | |
| `3 2 10` | 5 5 8 | 0 10 0 | |
| `2` | 5 5 | 0 10 | 8 + 0 = 8 |
| `3 9 1` | 5 5 | 0 11 | |
| `2` | 5 | 11 | 5 + 11 = 16 |
| `1 7 1` | 5 7 | 11 0 | |
| `2` | 5 | 11 | 7 + 0 = 7 |
| `2` | (empty) | (empty) | 5 + 11 = 16 |
| `2` | (empty) | (empty) | −1 |

Look at the row of the first `3 2 10`: the note `10` goes to height 1, the highest of the bottom two rotis, not to height 0. Look at the second `2`: the roti at height 1 leaves with `5 + 11 = 16`, and its note `11` is passed down into `add[0]`, which becomes `0 + 11 = 11`. That is why the last roti, at height 0, comes out with 16 although no pour ever wrote at height 0. The output is `8 16 7 16 -1`.

## Writing The Solution

The plan in code:

1. Read `q`. Make an empty `RotiPlate`.
2. For each command, call `push(x, c)`, `serve()` (and print the result), or `pour(k, v)`.
3. Collect the printed values and print them at the end, one per line.

A few details matter in every language:

- **`idx = min(k, size) − 1`** is computed with `k` as a 64-bit number in C++ and Java, because `k` can be up to `10^7` and we compare it with the size. If `idx` is `−1` (empty plate), the pour does nothing.
- **64-bit everywhere**: `val`, `add` and the answer. A roti that sits at the bottom through `2.5 · 10^4` pours of `10^6` grams has `2.5 · 10^10` grams.
- In Java and C the arrays are made once, as tall as the largest possible plate (`100 · q`). In Python and JavaScript, lists grow with `append` and shrink with `pop`.
- In Python, `extend([x] * c)` puts a batch of `c` rotis down in one fast call, instead of a Python loop of `c` steps.
- On serve, the note of the leaving roti must be **cleared** (or the slot removed). In Java and C the slot stays in the array, so the code sets `add[t] = 0`; the next push at that height would otherwise inherit an old note.

### Why every operation is O(1)

A `push` of `c` rotis costs `c` steps, but every roti is pushed once, so all pushes together cost the total number of rotis, at most `5 · 10^6`. A `pour` costs one addition. A `serve` costs two additions and a removal. So the whole run is `O(q + total rotis)`, no matter how deep the pours reach. Compare this with the brute force, where one pour alone can cost `5 · 10^6`.

### Amortized or worst case?

The word "amortized" is used for structures where one operation can be expensive but the total over all operations is small, like a two-stack queue that sometimes moves a whole stack. Here every pour and every serve is cheap **in the worst case**: one or two additions, never more. Only a batch push costs `c` steps, and those steps are paid once per roti for its whole life. So the honest bound is "`O(1)` per pour and serve, and each roti is pushed once". When you explain a method in an interview, say which kind of bound you mean: a judge or an interviewer will ask.

### A second wrong turn: a single global note

A tempting shortcut is one global counter: "every roti owes `g`". It works when every pour reaches the whole plate, because then every roti owes the same amount. But a pour on the bottom `k` rotis treats rotis differently: the ones above `k` are not covered. A single counter cannot tell them apart. The lesson: the note must be stored **at a height**, so that it covers exactly the rotis from that height down.

### A third wrong turn: notes keyed by roti, not by height

Another idea is to store, inside every roti, the list of pours that cover it. But a pour covers up to `5 · 10^6` rotis, so writing it into each of them is the brute force again. Writing it once, at the highest covered roti, and letting the stack carry it down is what saves the work.

[[code-tabs]]

## Testing / Reflection

[[visual:roti-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- Only pushes and serves, no pours: the rotis come out in reverse order with their own ghee.
- One pour that covers everything, then serves: every roti comes out with `x + v`.
- A pour on an empty plate, then a push and a serve: the pour has no effect.
- `serve` on an empty plate: `-1`, and the next commands work as usual.

### A second hand run: the second sample

The second sample is `3 3 5`, `1 1 1`, `1 2 1`, `3 1 100`, `2`, `2`.

| command | val | add | printed |
|---|---|---|---|
| `3 3 5` | (empty) | (empty) | |
| `1 1 1` | 1 | 0 | |
| `1 2 1` | 1 2 | 0 0 | |
| `3 1 100` | 1 2 | 100 0 | |
| `2` | 1 | 100 | 2 + 0 = 2 |
| `2` | (empty) | (empty) | 1 + 100 = 101 |

The first pour meets an empty plate: `idx = min(3, 0) − 1 = −1`, so nothing is written. The second pour reaches only the bottom roti, so its note goes to height 0. The output is `2 101`.

### Testing the code yourself

1. Run the two samples.
2. Write the brute force with a real list and compare it with your lazy code on a few hundred random command lists of up to 30 commands with tiny batches. Include pours deeper than the plate, and serves on an empty plate.
3. Make one large test: `2.5 · 10^4` batches of 100 rotis, then `2.5 · 10^4` pours over the whole plate mixed with serves. The brute force takes many seconds; the lazy code finishes at once. The values pass `2^31`, which also checks your 64-bit types.

### Why small tests do not show the problem

On the samples, the brute force and the lazy method both finish in an instant, and they print the same numbers. The difference only shows on a tall plate with many deep pours. That is why a slow but correct idea can feel finished: it passes every test you wrote by hand. Before you submit, multiply the worst cost of one operation by the number of operations. Here that is `5 · 10^6` rotis times `2.5 · 10^4` pours, which is far past the `10^8` simple steps a second allows. The number tells you to look for a lazy method before the judge tells you with a TLE.

### How fast is fast enough?

| Method | Work in the worst case | Time |
|---|---|---|
| pour on each roti | over `6 · 10^10` additions | minutes |
| lazy notes | about `5 · 10^6` pushes plus `5 · 10^4` steps | a few ms |

### Time and space

The time complexity is **`O(1)` per pour and per serve, and `O(c)` per batch of `c` rotis**: `O(q + R)` in total, where `R` is the total number of rotis pushed. The extra space is **`O(R)`** for `val` and `add`: two numbers per roti on the plate.

The brute force is `O(R)` per pour, so `O(q · R)` in total.

### Observations

- **Read late, update lazily.** When a value is only needed at the moment it leaves, an update can wait as a note until then.
- **A note at a height covers everything below it.** That turns "the bottom `k`" into a single write.
- **The stack carries the note down.** The leaving roti hands its note to the roti below, so the note always sits at the highest roti it still covers.
- **Clear what leaves.** A reused slot must not keep an old note.
- **Count the cost per element, not per operation.** A batch push looks expensive, but each roti is pushed once and served at most once, so the total is small.

### Common mistakes

- **Pouring on the top `k`** instead of the bottom `k`. The stack is stored bottom first, so the bottom `k` are indices `0` to `k − 1`.
- **Not passing the note down** on serve. The bottom rotis then lose every pour that was written above them.
- **Ignoring a pour that is deeper than the plate.** It must reach every roti.
- **Writing a note on an empty plate.** It must do nothing.
- **`int` ghee.** Values pass `2^31` after many big pours.
- **The roti-by-roti pour.** Correct, but over `10^10` additions on the large tests.

### Edge cases tested

- One push and one serve; serves on an empty plate; a pour on an empty plate.
- Pours with `k` much bigger than the plate, and pours with `k = 1`.
- Batches of 100 rotis that build a plate of millions.
- Thousands of pours of `10^6` grams on a few rotis, where the ghee passes `2^31`.

### Interview follow-ups

- **"Add an operation that prints the ghee of the bottom roti without removing it."** Its ghee is `val[0]` plus the sum of all notes, so keep a running total of every `add[j]` on the plate; it changes by `v` on each pour and does not change on serve (the note moves, it is not lost), except when the plate becomes empty.
- **"Pour on the top `k` instead."** Then a note at height `size − k` would cover everything **above** it, and new rotis pushed later must not inherit it. Store the note together with the height where it starts, and subtract it for rotis pushed later; or use a difference array with a running sum from the bottom.
- **"Multiply instead of add."** Notes then compose by multiplication, and passing a note down means multiplying `add[t − 1]` by it; the same lazy idea works for any operation that composes.
- **"Several plates, and a pour that reaches across plates."** Then the rotis no longer form one stack, and the note has to live where the covered part of each plate ends; a good answer reduces each plate to its own lazy stack and splits the pour into one note per plate.
- **"What if serves can take `m` rotis at once and print their total?"** Then the notes must be passed down `m` times, which is `O(m)`, still the cost of reading `m` rotis.

**Reflection: when a stack gets an update for its bottom part but values are only read at the top, write one lazy note at the highest element the update reaches, and let each leaving element pass its note down.**
