## Problem

**Simulate a terminal with three commands: `cd <path>` (with names, `.`, `..`, absolute or relative), `cd -` (go back to the folder before the last `cd`) and `pwd` (print the current folder). Paths can be very deep, so no command may copy a whole path.**

```text
Input                    Output
10                       /
pwd                      /home/meena/notes
cd /home/ravi            /home/ravi
cd ../meena/./notes      /
pwd                      /home/ravi
cd -
pwd
cd ../../..
pwd
cd -
pwd
```

`..` from `/home/ravi` goes to `/home`, then `meena` and `notes` go down. `cd -` returns to `/home/ravi`. Three `..` reach the root and stop there. The last `cd -` returns to `/home/ravi`.

## Understand The Problem

Let's not jump to code. Simplifying a path with `..` is a classic stack exercise: a name pushes, `..` pops. The new part here is `cd -`, which needs the **previous** folder too. How we keep that previous folder decides whether the solution is fast or slow.

> **Note:** In an interview, a "simulate these commands" problem always hides one expensive operation. Ask yourself early: "which command, done the obvious way, costs more than the size of its own input?" Here it is remembering the old path for `cd -`.

Let's break the statement into its **key parts**:

- The current folder is a **path from the root**, like `/home/ravi`.
- A path starting with `/` is **absolute** (starts at the root); otherwise it is **relative** (starts at the current folder).
- A name goes **down**, `..` goes **up**, `.` **stays**.
- `..` at the root **stays** at the root.
- `cd -` goes to the folder we were in **before the last `cd`**, and that `cd -` itself counts as a `cd`. So `cd -`, `cd -` comes back.
- At the start both the current and the previous folder are **`/`**.
- `pwd` prints the full path; the root is printed as `/`.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void changeDir(const string& path);   // cd <path> or cd -
string printDir();                     // pwd
// state: the current folder and the previous folder
```

We don't know every line yet. But we know there are two pieces of state, "where I am" and "where I was", and that both must be cheap to save and swap.

### Questions about the input

- Can a path be just `/`? **Yes**: it means the root.
- Can a path have `..` and `.` in the middle, like `/a/b/../c`? **Yes.**
- Can `..` go above the root? **No**, it stays at the root.
- Do folders need to exist? **No**: every folder you name exists.
- Can there be empty parts, like `a//b`, or a `/` at the end? **No.**
- How deep can a path get? **More than 40000 folders.**
- How many commands? **Up to 100000.**

### Questions about the output

- How much does `pwd` print in all? **At most 500000 characters.** So printing is never the slow part; the danger is in `cd`.
- What does `pwd` print at the root? **`/`.**

> **Note:** "At most 500000 characters printed" is a promise from the problem: a `pwd` can be long, but there are only a few long ones. It means we may walk the whole path in `pwd`. We may not walk the whole path in every `cd`.

### The commands as stack operations

It helps to write each part of a path as an operation on a stack of names, before thinking about `cd -` at all:

| part | stack operation | example from `/home/ravi` |
|---|---|---|
| a leading `/` | clear the stack | `/x` gives `/x` |
| a name | push it | `notes` gives `/home/ravi/notes` |
| `.` | nothing | stays `/home/ravi` |
| `..` | pop, unless empty | gives `/home` |

So without `cd -` this is pure stack simulation, and every `cd` costs the length of its own path. Keep this table in mind: the fast solution does the same four things, only on a different kind of stack.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
cd /home/ravi, cd ../meena/./notes, pwd     ->  /home/meena/notes
```

**Why this example?** It shows the stack nature of a path. The path `[home, ravi]` is a stack: `..` pops `ravi`, `meena` and `notes` are pushed, `.` does nothing.

```text
cd a/b/c, cd /x, cd -, pwd, cd -, pwd       ->  /a/b/c  then  /x
```

**Why this example?** `cd -` must **swap** "current" and "previous". The first `cd -` goes back to `/a/b/c`; the second goes back to `/x`. If `cd -` only moved to the previous folder without remembering the current one, the second `cd -` would stay in `/a/b/c`.

```text
cd .., pwd                                  ->  /
```

**Why this example?** `..` at the root. A stack of names is empty there, and popping an empty stack must not happen. The rule says: stay.

We will use the first sample for the hand run: it has absolute and relative paths, `.`, `..` past the root, and two `cd -`.

Some observations:

- Without `cd -`, the current folder is a stack of names, and each `cd` costs only the length of its own path.
- `cd -` needs the old stack after the new one has been made. If the two stacks are separate lists, we must **copy** the old one before changing it.
- But the old and the new path are almost the same: `cd x` from a folder 40000 deep changes only the top. Copying 40000 names to change one is the waste.
- Paths that share a beginning could share **storage** for it, if nothing below the top ever changes. In a stack, nothing below the top changes.

### Brute force

The most direct idea keeps the path as a list of names, and copies it into `prev` before every `cd`.

```python
new = [] if path.startswith("/") else list(cur)   # copy
for part in path.split("/"):
    if part in ("", "."):  continue
    if part == "..":       if new: new.pop()
    else:                  new.append(part)
prev, cur = cur, new
```

`cd -` is then a cheap swap of the two lists. This is correct, and our brute solution does exactly this. But the copy `list(cur)` costs the whole depth. Our anti test first goes 40000 folders down and then does about 100000 short moves: `cd x`, `cd ..`, `cd -`. Each one copies about 40000 names, so the total is about `4 · 10^9`: far too slow.

Can we avoid the copy by changing `cur` in place? Then the old path is lost, and `cd -` cannot go back. We could store only "what changed" and undo it for `cd -`, but `cd -` can be followed by more moves and more `cd -`, and the bookkeeping gets complicated quickly. We want something simpler: **two paths that never need copying**.

It is worth seeing why the copy feels unavoidable. With a list, `cur` and `prev` are two separate objects in memory. Making `prev` equal to the old `cur` while `cur` keeps changing means `prev` must have its **own** storage, and filling that storage costs the depth. The only way out is to make the two paths share storage, and sharing is only safe if neither side ever changes the shared part. A list does change in place (`pop` really removes the last name), so lists cannot share. We need a stack whose pop does not destroy anything.

### Optimal

Here is the key idea. Store every folder ever visited as a **frame**: a name and a link to its **parent** frame. Frame 0 is the root; its parent is itself. Frames are **never changed** after they are created.

```text
frame   name     parent
0       (root)   0
1       home     0
2       ravi     1
3       meena    1
4       notes    3
```

A directory is now just **one number**: the index of its top frame. `/home/ravi` is frame 2, because following parents from 2 gives `ravi`, `home`, root. `/home/meena/notes` is frame 4. Both share frame 1 (`home`): nothing is stored twice.

This is a stack written as a linked list, where each frame points to the one below it. The lesson built a stack on an array; this is the other classic way, and it has one special power: **many stacks can share their bottoms**, because nobody ever changes a frame below the top.

Now the commands are easy:

- **`cd <path>`:** start at `node = 0` if the path begins with `/`, else at `node = cur`. For each part: a name creates a new frame `(name, node)` and moves `node` to it (a push); `..` moves `node = parent[node]` (a pop, and the root stays because it is its own parent); `.` does nothing. At the end, `prev = cur` and `cur = node`.
- **`cd -`:** swap `cur` and `prev`. Two numbers, `O(1)`.
- **`pwd`:** follow `parent` from `cur` up to the root, collect the names, and print them in reverse, joined by `/`; or `/` for the root.

Here is the core in Python:

```python
def change_dir(path):
    global cur, prev
    if path == "-":
        cur, prev = prev, cur
        return
    node = 0 if path.startswith("/") else cur
    for part in path.split("/"):
        if part == "" or part == ".":
            continue
        if part == "..":
            node = parent[node]
        else:
            name.append(part)
            parent.append(node)
            node = len(name) - 1
    prev, cur = cur, node
```

Notice the "pop" for `..`: we do not delete anything. We just stand one frame lower. The frame above is still there, and it may still be the top of `prev`. That is exactly what makes `cd -` free.

Let's run it by hand on the first sample. The table lists the frames as they are created; `cur` and `prev` are frame numbers.

```text
command                  frames created            node walk          cur  prev  output
pwd                                                                   0    0     /
cd /home/ravi            1 home(0), 2 ravi(1)      0 -> 1 -> 2        2    0
cd ../meena/./notes      3 meena(1), 4 notes(3)    2 -> 1 -> 3 -> 4   4    2
pwd                                                                   4    2     /home/meena/notes
cd -                                               swap               2    4
pwd                                                                   2    4     /home/ravi
cd ../../..                                        2 -> 1 -> 0 -> 0   0    2
pwd                                                                   0    2     /
cd -                                               swap               2    0
pwd                                                                   2    0     /home/ravi
```

The output is the expected one. Look at the step `cd ../meena/./notes`: `..` moved from frame 2 to frame 1 without deleting frame 2, so `prev = 2` still means `/home/ravi`, and the first `cd -` can return there by swapping two numbers. Look at `cd ../../..`: the third `..` is at frame 0, whose parent is 0, so it stays at the root.

> **Note:** A folder name can appear in many frames: if a student goes into `notes`, back up, and into `notes` again, a new frame is created the second time. That is fine. Two frames with the same name and the same parent print the same path. We never need to compare directories, only to print them, so duplicates cost a little memory and nothing else.

**Why is it correct?** Claim: at every moment, following parents from `cur` prints the current folder, and following parents from `prev` prints the previous one. At the start both are frame 0, the root. A name step from `node` creates a frame whose parent is `node`, so its path is `node`'s path plus the name: a push. A `..` step goes to `parent[node]`, whose path is `node`'s path without its last name, or the root if `node` is the root: a pop that cannot go below the root. Since frames never change, the paths of `cur` and `prev` never change by themselves; only reassigning `cur` and `prev` changes them. `cd` assigns `prev = cur` and `cur = node`, and `cd -` swaps them, exactly as the statement says.

**How much work?** A `cd` does one step per part of its path, so its cost is the length of its own command. A `cd -` is `O(1)`. A `pwd` costs the depth of the folder, which is the length of what it prints, and the problem promises at most 500000 printed characters in all. So the total is `O(input + output)`, no matter how deep the paths get.

**Why is sharing safe?** Sharing goes wrong when one owner changes something another owner still uses. Here nothing ever changes: a frame is written once, when it is created, and only read after that. `cur` and `prev` may point into the same chain, a later `cd` may add frames on top of either, and none of that can change what an existing frame number means. This "write once, then only read" rule is the whole safety argument, and it is worth saying out loud in an interview: "frames are immutable, so two directories can share them".

#### A wrong turn: popping at the root

With a list of names, `..` is `pop()`. At the root the list is empty, and `pop()` raises an error in Python; in C++ `pop_back()` on an empty `vector` is undefined behaviour, and in Java `pop()` on an empty `ArrayDeque` throws. The statement says `..` at the root stays at the root. **Lesson: every pop needs an "is it empty?" check, unless the structure makes emptiness impossible, like our root that is its own parent.**

#### A wrong turn: `cd -` that does not update `prev`

```text
cd /p, cd /q, cd -, cd -, pwd
correct:   cd - -> /p (prev = /q),  cd - -> /q          prints /q
wrong:     cd - -> /p (prev stays /p), cd - -> /p      prints /p
```

The statement says `cd -` is itself a `cd`, so it must set "previous" to the folder it leaves. **Lesson: `cd -` is a swap, not a move.**

#### A wrong turn: forgetting the leading `/`

If every path starts from the current folder, `cd /home` from `/lab` goes to `/lab/home`. The leading `/` must restart from the root. **Lesson: read where a path starts before reading what it says.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is frame 0 the root, with `parent[0] = 0`? Yes, so `..` at the root stays.
- Does a path starting with `/` start at frame 0, and any other path at `cur`? Yes.
- Are empty parts (from the leading `/`) and `.` skipped? Yes.
- Does a name always create a **new** frame on top of `node`, never change an old one? Yes.
- Does `cd` set `prev = cur` before `cur = node`? Yes.
- Is `cd -` a swap? Yes.
- Does `pwd` print `/` for the root? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: a directory is one number, and frames are shared because they never change. Every reference, in all five languages, is the same three short functions around two growing arrays.

## Testing / Reflection

Let's watch the code on the first sample. Every `cd`, `cd -` and `pwd` is one frame. Watch the `name` and `parent` arrays grow, and `cur` and `prev` move between frame numbers.

[[visual:lab-terminal-dry-run]]

### What is the time complexity?

A `cd` costs the number of parts in its path, a `cd -` costs `O(1)`, and a `pwd` costs the depth it prints. The time complexity is `O(input size + output size)`: at most about `9 · 10^5 + 5 · 10^5` steps. The copying brute force costs `O(depth)` for every `cd` on top of that, about `4 · 10^9` on our anti tests.

### What is the space complexity?

One frame per name in the input, so `O(input size)`. Frames are never freed, even when no directory uses them any more. With at most 900 KB of input that is a few hundred thousand frames, which is fine. (A real shell would free unused frames; reference counting is the usual tool.)

### Interesting observations

- This is a **persistent stack**: every version of the stack stays usable, because a push makes a new frame and a pop only moves a pointer. Persistent structures are the clean way to support "go back to an earlier version".
- The tree of frames is not the folder tree of the disk. Two frames can stand for the same folder. Our frames are a history of pushes, shaped like a tree because pushes from the same frame branch out.
- `cd -` is like the undo of the parcel-pile problem, but with only one step of memory and a swap instead of a stack of changes. There, undo had to remember every change, because undos chain; here `cd -` toggles between two places, so two numbers are enough.
- The same idea, nodes with parent links and a pointer to the current one, is how version control systems store commit history, and how text editors with undo trees work.

### Common mistakes

- Copying the whole path on every `cd`: correct but `O(depth)` each.
- Popping at the root without a check.
- `cd -` that does not update the previous folder.
- Treating absolute paths as relative.
- Treating `.` as a folder name and pushing it.
- Printing an empty line instead of `/` for the root. The join of an empty list of names is an empty string, so the root needs its own case, or a leading `/` that is always printed.
- In C++ or Java, reading the commands with `>>` / `next()` and losing the link between `cd` and its path: read whole lines.
- Rebuilding `pwd` with repeated string concatenation at the front (`"/" + name + path`), which is quadratic on deep paths; collect the names and join once.

### Edge cases our tests check

`pwd` at the root, `..` at the root, `cd -` as the first command, two `cd -` in a row, an absolute path from inside a folder, many `..` past the root and back, `.` everywhere, `..` inside an absolute path, the path `/` alone, the longest folder names, and paths more than 40000 folders deep followed by about 100000 short moves.

### A longer hand run: `cd -` after `..`

The case people doubt most is "`..` deleted the folder, so how can `cd -` go back into it?". Take `cd a/b`, `cd ..`, `cd -`, `pwd`:

```text
command    frames             node walk        cur  prev
cd a/b     1 a(0), 2 b(1)     0 -> 1 -> 2      2    0
cd ..                         2 -> 1           1    2
cd -                          swap             2    1
pwd                                                         prints /a/b
```

`..` only moved from frame 2 to frame 1. Frame 2 (`b`, parent 1) is still in the arrays, and `prev = 2` still points at it. With a list of names, `..` would really remove `b`, and getting it back would need the copy we are trying to avoid.

### A deep test, seen from the frames

Our anti test begins with one `cd` that goes 40000 folders down. That creates frames 1 to 40000, each the parent of the next. Then come commands like `cd p`, `cd ..`, `cd -`. A `cd p` adds one frame on top of `cur`; a `cd ..` moves one step down; a `cd -` swaps. None of them touches the 40000 frames below. With lists, every one of these commands would copy 40000 names first. That difference, 1 step against 40000 steps, repeated 100000 times, is the whole story of this problem.

### What the arrays look like in memory

In C++, Java, C and JavaScript the frames live in two parallel arrays, exactly like the array-based stack of the lesson, with one difference: we never shrink them.

```text
index    0     1      2      3       4
name     ""    home   ravi   meena   notes
parent   0     0      1      1       3
cur = 2, prev = 4
```

A push appends one cell to each array. A pop changes no array at all; it only moves `node` to `parent[node]`. So the arrays only grow, by one cell per folder name in the input. The C reference even keeps all names in one big character pool and stores, for each frame, where its name starts and how long it is, so that no small strings are allocated.

### Reading the commands

Each command is a whole line, and a path never has spaces, so the simplest safe way is to read line by line: `pwd` is the whole line, and for `cd` the path is everything after the first three characters `cd `. Splitting the path on `/` gives an empty first part for an absolute path, which we skip like `.`. In C++ the references use `getline`; in Java, `BufferedReader.readLine`; in C, `fgets` (and the trailing newline is removed by hand). Reading word by word would also work here, but line reading keeps `cd` and its path together without any thinking.

### Testing it yourself: a stress test

Compare the frame solution with the list-copying brute force on thousands of short random command lists: two or three folder names, many `..`, `.` and `cd -`, and a `pwd` after every command. Short tests make a failing case easy to trace with the table of frames, `cur` and `prev`. Make sure your generator produces `..` at the root and several `cd -` in a row; those are the two places where the wrong turns of this problem live.

### How the tests were built

The generator replays every command on its own frames, so it knows the printed length of every `pwd` and drops a `pwd` when the total would pass 500000 characters. Modes make random mixes of absolute and relative paths, many `..` at the root, long runs of `cd -` (to catch a `cd -` that forgets to update), mostly absolute paths (to catch the missing leading `/`), and the deep mode used as the anti test for copying.

### Check yourself

Trace these with frames, `cur` and `prev`, starting at `/`:

```text
cd x/y, cd -, cd -, cd ../z, pwd           ->  /x/z
cd /, cd .., cd -, pwd                     ->  /
```

In the first, the two `cd -` bring you back to `/x/y`, then `..` goes to `x` and `z` adds a frame on it. In the second, every folder is the root: `cd -` swaps two copies of frame 0.

### Why not build the real folder tree?

A natural alternative is to build the folder tree of the disk: each folder keeps a map from child names to child folders, and `cd name` looks the child up (creating it if needed). That also works, and it is `O(1)` per step with a hash map. It even avoids duplicate frames. But it needs a map per folder, which is more memory and more code, and this problem never asks "is this the same folder?". Our frames skip the maps: a name always makes a new frame. Choose the plain version unless the follow-up needs real folders, for example a `mkdir` command or a question like "how many different folders were visited?".

### What if `cd -` remembered more?

Our `cd -` remembers exactly one folder. Real shells also have a stack of folders (`pushd` and `popd`). With frames, such a stack is cheap too: it is a stack of frame numbers, one int per entry, and pushing the current folder never copies a path. This is the general lesson: once a directory is one number, any history of directories is just a list of numbers. The expensive part, the path, is stored once in the shared frames.

### Interview follow-ups

- "Also support `mkdir` and fail `cd` into a missing folder." Then frames must be real folders: keep a map of children per folder, and look a name up before moving.
- "Support `cd -N`, back N steps in history." Keep a stack (or list) of visited frame numbers; each entry is one int, so it stays cheap.
- "Print the path relative to another folder." Walk both up to their lowest common frame; that needs depths, or a set of the frames on one path.
- "Free memory for frames nobody uses." Reference counting on frames: a frame is freed when no directory and no child points to it.
- "Process symbolic links." A link replaces a name by another path; the walk must restart from the link's target, and loops become possible.

**Reflection links a new idea to an old one: the lesson built a stack on an array, where pop clears the top; here the stack is built from linked frames that are never changed, so a pop only moves a pointer, and the old top stays alive for anyone who still points at it. That one choice turns "save a copy for `cd -`" into "save one number".**
