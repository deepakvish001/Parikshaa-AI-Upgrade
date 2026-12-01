## Problem

**Run a script of commands on boxes (`val`, `next`) and variables that hold arrows to boxes: `X = new V`, `X = Y`, `X = Y.next`, `X.next = Y`, `X.val = V` and `print X`. For each `print`, show the values along the chain from `X`, or `null`.**

```text
Input                 Output
10                    9 5
p = new 5             9 5 4
q = new 8
q.next = p
r = q
r.val = 9
print q
q = new 4
s = r.next
s.next = q
print r
```

`r = q` gives the 8 box a second arrow, so `r.val = 9` is seen through `q`. Later `q` moves to a new box, but `r` stays on the 9 box, and the new box 4 is hung behind the 5 box.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For trace questions the most useful question is "does `X = Y` copy the object or the arrow?" In Java, Python and with C++ pointers, it copies the arrow. This whole problem is built on that one answer.

Let's break the statement into its **key parts**:

- There are two kinds of things: **boxes** (with `val` and `next`) and **variables** (names that hold an arrow or `null`).
- Three commands **move a variable's arrow**: `X = new V`, `X = Y`, `X = Y.next`. No existing box changes.
- Two commands **change a box**: `X.next = Y` and `X.val = V`. Every variable that points to that box sees the change.
- `print X` **walks** the chain from `X`'s box and prints the values. If `X` is `null`, it prints the word `null`. This is important.
- The script is fair: no reading an unassigned name, no `.next` or `.val` on `null`, and no cycles.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<string> runScript(const vector<vector<string>>& cmds) {
    // boxes: val[], nxt[]   (box 0 = null)
    // variables: name -> box number
    // for each command: change a box, or move one arrow, or print a chain
}
```

We don't know every line yet. But we know what goes in (the commands, already split into words) and what comes out (one line per `print`). The rest is choosing how to store boxes and arrows.

### Questions about the input

- Can a variable be `null`? **Yes.** `X = null`, or `X = Y.next` at the end of a chain.
- Can two variables point to the same box? **Yes.** That is aliasing, and it is the heart of the problem.
- Can a box have no variable pointing to it? **Yes.** It can still be reached through another box's `next`, or be lost for good.
- Can `X.next = Y` make a loop? **No.** The script never does.
- How many commands? **Up to `3 · 10^4`.** At most `10^5` values are printed in total.
- How big are values? **`−1000` to `1000`.** No overflow anywhere.

### Questions about the output

- What does one `print` show? **One line**: the values on the chain, or `null`.
- Is the chain printed as it is now, or as it was when it was built? **As it is now**, at the moment of the `print`.
- Can there be two right outputs? **No.** Every command has one exact meaning.

> **Note:** These questions look small, but one different answer changes the solution. If `X = Y` copied the box, `r.val = 9` would not change `q`, and the first line of the sample would be `8 5`. Getting the meaning right is the whole problem.

### Choosing what to store

We need to represent boxes, arrows and variables.

- A **box** has a number. We keep `val[i]` and `nxt[i]` in two arrays: the **array pool** from the lesson. Box 0 is never made, so `0` can mean `null`.
- An **arrow** is just a box number.
- A **variable** is a name mapped to a box number: a hash map (`dict` in Python, `unordered_map` in C++, `HashMap` in Java).

So `X = Y` copies a **number** from one map entry to another. No box is touched, exactly like copying a pointer or a Java reference.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = new 1
b = a
b.val = 2
print a          ->  2
```

**Why this example?** It is the smallest aliasing case. `b = a` copies the arrow, so there is one box with two names, and a change through `b` is seen through `a`.

```text
a = new 1
b = a
b = new 2
print a          ->  1
```

**Why this example?** It is the other half of the rule. `b = new 2` moves only `b`. The box of `a` is not touched.

```text
x = new 1
y = x.next
print y          ->  null
```

**Why this example?** It shows `null` coming from a follow, and a `print` of a `null` variable. Code that reads `val` before checking for `null` crashes here.

We will use the first sample for the hand run. It has new boxes, an alias, a change through the alias, a variable that moves away, a follow and a link, so it uses every command kind.

Some observations:

- Every command does **one** small thing: one map write, or one array write, or one walk for `print`.
- The meaning of a command depends only on the current state, never on the past. So a plain simulation, in order, is correct.
- The only work that is not `O(1)` is `print`, and it costs exactly the number of values it prints.

### Brute force

The most direct idea: use the language's own objects, because they already behave like the boxes in the script.

```python
class Box:
    def __init__(self, val):
        self.val = val
        self.next = None

var = {}
# X = new V      ->  var[X] = Box(V)
# X = Y          ->  var[X] = var[Y]
# X = Y.next     ->  var[X] = var[Y].next
# X.next = Y     ->  var[X].next = var[Y]
# X.val = V      ->  var[X].val = V
```

In Python, `var[X] = var[Y]` copies a reference, never the object. So this program is correct almost by accident: the language already follows the rule of the script. It costs `O(m + P)`, where `P` is the number of printed values. It is our **checker**.

Is there anything to improve? Not in big-O: every command must be read and every printed value must be written. What we can improve is the form. In C there are no references, a `new` per box is slow in many languages, and in an exam you want to **see** every arrow. The array pool gives all three.

### Optimal

The same simulation, on the pool. Each command becomes one or two lines:

```python
if p[0] == "print":
    box = var[p[1]]
    vals = []
    while box != 0:
        vals.append(str(val[box]))
        box = nxt[box]
    out.append(" ".join(vals) if vals else "null")
elif p[0].endswith(".next"):
    nxt[var[p[0][:-5]]] = 0 if p[2] == "null" else var[p[2]]
elif p[0].endswith(".val"):
    val[var[p[0][:-4]]] = int(p[2])
elif p[2] == "new":
    val.append(int(p[3]))
    nxt.append(0)
    var[p[0]] = len(val) - 1
elif p[2].endswith(".next"):
    var[p[0]] = nxt[var[p[2][:-5]]]
else:
    var[p[0]] = 0 if p[2] == "null" else var[p[2]]
```

How do we split a command into its parts? Every command is a few words separated by single spaces, so we split the line on spaces. A `print` has 2 words, `X = new V` has 4, and every other command has 3. A name with a field, like `q.next` or `r.val`, stays one word, and we cut the last 5 letters (`.next`) or 4 letters (`.val`) to get the variable's name. In languages that read word by word (C, Java's `In` class, JavaScript), we use the same counts: read the first word; if it is `print`, read one more; otherwise read `=` and the third word, and read a fourth word only when the third word is `new`.

The order of the tests matters. We first look at the **left side**: `print`, `X.next`, `X.val`. Only then do we look at the right side of a plain `X = …`: `new`, `Y.next`, or a name or `null`.

Let's run the first sample by hand. We write each box as `[number: val → next]`.

```text
command        variables              boxes
p = new 5      p=1                    [1: 5 -> 0]
q = new 8      p=1 q=2                [1: 5 -> 0] [2: 8 -> 0]
q.next = p     p=1 q=2                [1: 5 -> 0] [2: 8 -> 1]
r = q          p=1 q=2 r=2            same
r.val = 9      p=1 q=2 r=2            [1: 5 -> 0] [2: 9 -> 1]
print q        walk 2 -> 1            prints "9 5"
q = new 4      p=1 q=3 r=2            [3: 4 -> 0] added
s = r.next     p=1 q=3 r=2 s=1        same
s.next = q     p=1 q=3 r=2 s=1        [1: 5 -> 3]
print r        walk 2 -> 1 -> 3       prints "9 5 4"
```

Look at the rows one by one and ask the question from the note: box or arrow?

- `r = q`: arrow. `r` gets the number 2. Box 2 now has two names.
- `r.val = 9`: box. Box 2 changes, and `q` sees it because `q` is also 2.
- `q = new 4`: arrow. Only `q` moves, to 3. `r` is still 2. Nothing is lost: box 2 still points to box 1.
- `s = r.next`: arrow. `s` gets `nxt[2]`, which is 1.
- `s.next = q`: box. Box 1 now points to box 3. `p` points to box 1 too, so `print p` here would show `5 4`.

The two prints give `9 5` and `9 5 4`. It matches.

Here is the picture just before and just after `s.next = q`, with variables on the left and boxes on the right:

```text
before:  r --> [2: 9] --> [1: 5] --> null        q --> [3: 4] --> null
                          ^
         p, s ------------+

after:   r --> [2: 9] --> [1: 5] --> [3: 4] --> null
                          ^          ^
         p, s ------------+          +---- q
```

One arrow inside box 1 changed. No variable moved. That single write is why both `r` and `p` now reach the 4 box.

Now the second sample, which is about `null`.

```text
command        variables              boxes
x = new 1      x=1                    [1: 1 -> 0]
y = x.next     x=1 y=0                same
print y        y is 0                 prints "null"
z = new 2      x=1 y=0 z=2            [2: 2 -> 0]
z.next = x     x=1 y=0 z=2            [2: 2 -> 1]
x = null       x=0 y=0 z=2            same
print z        walk 2 -> 1            prints "2 1"
print x        x is 0                 prints "null"
z.next = null  x=0 y=0 z=2            [2: 2 -> 0]
print z        walk 2                 prints "2"
```

`x = null` moves only `x`. Box 1 is still reachable through box 2, so `print z` still shows `2 1`. Then `z.next = null` cuts that arrow, and box 1 is unreachable. In Java the garbage collector would free it; in C++ with `new` it would be a leak; in our pool it just sits there unused.

> **Note:** The `print` loop checks `box != 0` **before** it reads `val[box]`. A `while` loop does that by its shape. A `do … while` loop reads first and checks later, which is exactly the shape that crashes on `print x` when `x` is `null`.

Why is the simulation always right? Each command in the table describes one change to the state (boxes and variables), and our code makes exactly that change and nothing else: map writes for the three "move an arrow" commands, array writes for the two "change a box" commands, and a read-only walk for `print`. Since the state after every command matches the script's meaning, every `print` sees the true chain.

Now some wrong turns worth seeing.

**Wrong turn 1: "`X = Y` copies the box".** A program that makes a new box with `Y`'s `val` and `next` on `X = Y` gives `r` its own copy of the 8 box. Then `r.val = 9` changes the copy, and `print q` shows `8 5`. **Lesson: assignment between pointers or references copies the arrow. If you want a copy of the object, you must make one on purpose with `new`.**

**Wrong turn 2: linking a copy.** A C++ program does `x->next = new Node(*y);` on `X.next = Y`. The chain looks right at first, but later changes through `Y` are not seen. In the test `a = new 1`, `b = new 2`, `a.next = b`, `b.val = 5`, `print a`, it prints `1 2` instead of `1 5`. **Lesson: linking means pointing to the node itself. A copied node is a different node, even with the same values.**

**Wrong turn 3: reading before checking.** A Java `do … while` loop prints `cur.val` and then checks `cur != null`. On the second sample, `print y` throws a `NullPointerException`. **Lesson: every `x.val` or `x->val` needs an answer to "can `x` be null here?" before it runs.**

A quieter wrong idea is worth one line too: some people store the **name** `Y` in the box on `X.next = Y`, and look it up at print time. Then a later `Y = new …` would change `X`'s chain. It does not: `X.next = Y` copies `Y`'s arrow **now**, and later moves of `Y` do not matter.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is box 0 reserved, so `0` means `null`? Yes.
- Do we test the left side (`print`, `.next`, `.val`) before the right side? Yes.
- Does `X = Y` copy a box number, never a box? Yes.
- Does `X.next = null` and `X = null` give 0? Yes.
- Does `print` check for 0 before reading `val`? Yes.

The words of each command are read in `main`: two words for `print`, four for `X = new V`, three for the rest. C keeps the variables in a small hash table of its own, because C has no map.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one command, labelled by what it does: a new box, an alias, a follow, a link, a value change or a print.

[[visual:arrow-script-dry-run]]

### What is the time complexity?

Each of the five non-print commands is `O(1)`: one or two array or map operations (a hash map lookup is `O(1)` on average, with names of at most 6 letters). A `print` costs one step per printed value. So the time complexity is `O(m + P)`, where `P ≤ 10^5` is the total number of printed values.

### What is the space complexity?

At most one box per `new`, so at most `m` boxes, plus one map entry per name. `O(m)` space.

### Interesting observations

- Boxes are never freed in the pool. A box that no variable and no other box can reach is garbage. In this problem garbage does no harm; in a long-running C++ program it would be a leak.
- The "no cycles" promise is what makes `print` safe. Without it, `a.next = a` and `print a` would never end. The next chapter teaches how to detect such a loop.
- The same five lines can be written with real pointers: `var[X] = var[Y]`, `var[X] = var[Y]->next`, `var[X]->next = var[Y]`, `var[X]->val = V`. The pool version and the pointer version are the same boxes and arrows.
- Names can be reused freely. When `q = new 4` runs, the name `q` simply starts pointing somewhere else; the old box keeps its place and its links.
- The question "box or arrow?" is the one the lesson asked for every line. It is also the question interviewers test with "what does this print?" snippets.

### Common mistakes

- Copying a box on `X = Y`.
- Linking a copy on `X.next = Y`.
- Reading `val` of a `null` variable in `print`.
- Testing the right side before the left side, so `a.next = b` is read as "`a.next` is a variable".
- Using `std::ref` or another library name for your own helper in C++.
- Forgetting that `X = Y.next` reads `Y`'s box **now**: if box links change later, `X` does not follow them.
- Treating the word `null` as a variable name and looking it up in the map.

### Testing against the brute force

The object-based brute force is the natural partner for a stress test, because it uses the language's own references. The generator matters: it must simulate the script as it writes it, so that every read is of an assigned name, every `.next` and `.val` is on a non-null variable, and no link makes a cycle (we only link a box to a box made **later**, which can never close a loop). It should make many aliases followed by changes through one name and prints through another, and many `null` variables that get printed.

### Edge cases our tests check

One box and one print, a variable that is `null` from the start, a print through an alias, the longest name with the smallest and largest values, a change through a linked box, moving an alias away, following a `null` arrow, cutting a middle box out, a tail pointer moved and cleared, `a = a`, and scripts of `3 · 10^4` commands, including a long chain built with a tail pointer and printed many times.

### Interview follow-ups

- "Add `X = copy Y`, a real copy of one box." Append a new box with `val[var[Y]]` and `nxt[var[Y]]`, and point `X` to it.
- "Add `delete X`." In the pool, mark the box dead; any later use through another name is a dangling pointer, and your program could report it.
- "Allow cycles, and make `print` stop at the first repeated box." Keep a `seen` mark per box during the walk, as in the desk-referral problem.

- "Add `X == Y`, which prints `true` or `false`." Compare the two box numbers, not the values: two different boxes with equal `val` are not equal, exactly like `==` on Java objects or on C++ pointers. Comparing `val` instead is the value-versus-identity mistake again.

**Reflection: every line of pointer code either changes a box or moves one arrow; keep boxes in a pool and names in a map, and the trickiest "what does this print?" question becomes a few array writes.**
