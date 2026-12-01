## Problem

**Two chat logs, each already in time order. Each line is `HH:MM name message`. Print one log with all the lines in time order. On equal times, the line from the first log comes first.**

```text
Input                               Output
3 3                                 09:05 papa good morning sab ko
09:05 papa good morning sab ko      09:10 dadi jai shri krishna
09:30 riya kal school band hai      09:30 riya kal school band hai
10:15 mummy lunch me rajma chawal   09:30 chintu ok ok
09:10 dadi jai shri krishna         10:15 mummy lunch me rajma chawal
09:30 chintu ok ok                  11:00 dadi photo bhejo
11:00 dadi photo bhejo
```

The first three lines after `3 3` are the first log, the last three are the second log. Riya and Chintu both wrote at `09:30`, and Riya's line is from the first log, so it comes first.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. "Each log is already in time order" is the clue. Two lists that are each in order can be joined with two indices, one per list, without any sorting.

Let's break the statement into its **key parts**:

- The first line has `n` and `m`: the number of lines in the **first** and the **second** log.
- Each log line is `HH:MM name message`. The **time** is always the **first 5 characters**.
- The **message is the rest of the line**, with its spaces. We never change a line; we only decide the **order** of whole lines.
- Each log is **already in time order**, and equal times can appear.
- On **equal times**, a line from the **first log** goes before a line from the **second log**.
- A log can be **empty** (`n = 0` or `m = 0`).

We write the whole program ourselves, so let's write its shape first:

```cpp
vector<string> mergeLogs(const vector<string>& a, const vector<string>& b) {
    // i walks the first log, j walks the second
    // while both have lines left: write the earlier one and move its index
    // then copy what is left of either log
}

int main() {
    // read n and m, eat the rest of that line
    // read n whole lines into a, then m whole lines into b
    // print mergeLogs(a, b), one line each
    return 0;
}
```

We do not know the loop body yet, but we know the input is two lists of whole lines, and the output is the same lines in a new order.

### Questions about the lines

- Is the time always two digits for the hour and two for the minute? **Yes**. `9:05` is written `09:05`.
- Can a message have many words? **Yes**, and all of them must be printed.
- Can a line start or end with a space? **No**. That matters because some judges trim lines.
- Can a log be empty? **Yes**, then the answer is the other log as it is.

### Questions about the order

- Can two lines of the **same** log have the same time? **Yes**. They keep their order.
- Can a line of the first log and a line of the second log have the same time? **Yes**, and the first log's line goes first.
- How many lines can there be? **Up to `2·10^4` in each log, and at most `4·10^5` characters in all.** So the output is big, and we print it once at the end.

> **Note:** For big outputs, collect everything in one string (C++) or one `StringBuilder` (Java) and print once, with `'\n'` and not `endl`. Printing line by line with flushing can be slow enough to fail.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
first:  09:05 papa ...      second: 09:10 dadi ...
        09:30 riya ...              09:30 chintu ...
->  09:05 papa, 09:10 dadi, 09:30 riya, 09:30 chintu
```

**Why this example?** The lines take turns, and there is one tie. It checks both the normal choice and the tie rule.

```text
first:  23:59 raju ...      second: 00:00 meena ...
                                    23:59 sonu ...
                                    23:59 meena ...
->  00:00 meena, 23:59 raju, 23:59 sonu, 23:59 meena
```

**Why this example?** The first log has only one line, and the second log has two lines at the same time as it. After Raju's line, the first log is **empty**, and the two remaining lines of the second log must still be printed.

```text
first:  (empty)             second: 08:00 nana ...
->  08:00 nana ...
```

**Why this example?** One log is empty from the start. The loop that compares two lines never runs, and all the work is in copying the rest.

We will use the first sample for our hand run. It has turns, a tie, and a log that runs out first.

```text
09:05 papa 09:30 pe milte hain   ->  time is 09:05, the message is "09:30 pe milte hain"
```

**Why this example?** The message itself starts with a time. Only the **first 5 characters** of the line are its time; anything after the name belongs to the message. Code that searches the line for "a time" could pick the wrong one.

Some observations:

- The earliest line of all is the **first line of one of the two logs**: each log starts with its own earliest line.
- After we write that line, the same is true again for what is left. So we only ever compare **the next line of each log**: two lines, not all of them.
- Because the time has a **fixed width** with leading zeros, comparing the 5 characters as **text** gives the same order as comparing the times. `09:30 < 10:15` as text, and `09:05 < 09:30` as text. Comparing digit by digit from the left is exactly how dictionary order works.
- The message is never looked at, only carried. So we should keep each line as **one string** from reading to printing.

### Brute force

A simple idea that needs no cleverness: a day has only `1440` minutes. Walk every minute from `00:00` to `23:59`. For each minute, write every line of the first log with that time, then every line of the second log with that time.

```python
for minute in range(1440):
    stamp = f"{minute // 60:02d}:{minute % 60:02d}"
    for s in a:
        if s[:5] == stamp:
            out.append(s)
    for s in b:
        if s[:5] == stamp:
            out.append(s)
```

This is correct. The tie rule holds, because for each minute we look at the first log before the second. Lines of one log with the same time keep their order, because we scan each log from the top.

Let's run it by hand on the first sample, only for the minutes that have lines:

- `09:05`: the first log has Papa's line. Write it.
- `09:10`: only the second log has a line, Dadi's.
- `09:30`: the first log has Riya's line, then the second log has Chintu's. Riya first.
- `10:15`: Mummy's line. `11:00`: Dadi's second line.

The output matches. But how much work is it? For each of the `1440` minutes we scan all `n + m` lines. With `4·10^4` lines that is about `5.8·10^7` checks, each one comparing 5 characters. In C++ that might pass; in Python it is far too slow. And most of those checks are wasted: for most minutes, no line matches at all.

Where is the waste? We scan the whole log again and again, but the log is **already in order**. When we are at minute `10:15`, every line before Riya's `09:30` is already written. There is no need to look at them again.

### Optimal

So let's keep one index per log: `i` for the next unwritten line of the first log, and `j` for the second. At each step, compare the times of `a[i]` and `b[j]`, write the earlier line, and move only that index.

```python
while i < len(a) and j < len(b):
    ta = a[i][:5]
    tb = b[j][:5]
    if ta <= tb:
        merged.append(a[i])
        i += 1
    else:
        merged.append(b[j])
        j += 1
```

The `<=` is the tie rule: when the times are equal, the first log's line goes out first. When one log runs out, the loop stops. The lines left in the other log are all later than everything written so far, so we copy them as they are:

```python
while i < len(a):
    merged.append(a[i])
    i += 1
while j < len(b):
    merged.append(b[j])
    j += 1
```

Only one of these two loops does any work, because the first loop ended when one log ran out.

Let's run it by hand on the first sample, starting from `i = 0` and `j = 0`:

- `ta = 09:05`, `tb = 09:10`. `09:05 <= 09:10`, so write Papa's line. `i = 1`.
- `ta = 09:30`, `tb = 09:10`. Not `<=`, so write Dadi's line. `j = 1`.
- `ta = 09:30`, `tb = 09:30`. Equal, and `<=` is true, so write Riya's line first. `i = 2`.
- `ta = 10:15`, `tb = 09:30`. Write Chintu's line. `j = 2`.
- `ta = 10:15`, `tb = 11:00`. Write Mummy's line. `i = 3`, and the first log is used up.
- Copy the rest of the second log: Dadi's `11:00` line.

Six lines, in the expected order.

Why is this always right, and not only on this sample? Look at what is true after every step: every line already written is **no later** than every line not yet written. At the start nothing is written, so it is true. At each step we write the smaller of `a[i]` and `b[j]`. Every other unwritten line of the first log is at least `a[i]`, because that log is in order, and the same holds for the second log. So the line we write is no later than anything left, and the rule stays true. Ties keep their order too: inside one log we never jump over a line, and across the logs `<=` sends the first log's line out first. When the loop ends, the copy loops only add lines that are later still.

How much work is it? Every step writes one line and moves one index forward. Neither index ever moves back. So there are exactly `n + m` steps, each comparing 5 characters: `O(n + m)` comparisons, plus `O(L)` to read and print `L` characters.

> **Note:** In C++, `a[i].substr(0, 5)` takes 5 characters **starting at** index 0: the second number is a **length**. In Java, `a[i].substring(0, 5)` stops **before** index 5: the second number is an **end**. Here both give the same 5 characters, but with other numbers they differ. This is one of the classic traps from the strings basics chapter.

Instead of text, we could also turn each time into minutes: `(h1 − '0') · 10 + (h2 − '0')` hours, times `60`, plus the minutes. That works with any format and is a good habit when the width is not fixed. Here both ways give the same order, and the text comparison is shorter.

A wrong turn worth seeing: a learner who has used `split` a lot reads each line as three parts, `time`, `name` and `msg`, with `line.split()`. It feels tidy. But `split()` cuts the message at **every** space, so `msg` is only its first word, and `good morning sab ko` prints as `good`. **Lesson: when the statement says "the rest of the line", read whole lines and keep them whole. Split off only the part you need, here the first 5 characters.**

A second wrong turn: the merge loop with `<` instead of `<=`. It passes every test without ties, and then writes Chintu before Riya. **Lesson: every comparison in a merge is also a tie rule. Decide it from the statement, not by habit.**

A third one: forgetting the two copy loops. The code passes when both logs end at about the same time, and loses the last lines of the longer log otherwise.

Let's recap what we found:

1. The next line of the merged log is always the next line of one of the two logs.
2. Fixed-width times compare correctly as text, so the first 5 characters are enough.
3. `<=` puts the first log first on ties, and after the loop the rest of one log is copied.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- After `cin >> n >> m`, do we eat the rest of that line before the first `getline`? Yes. In Java, `nextLine()` in our `In` class starts from the next line.
- Do we read each log line whole, with `getline` or `nextLine()`? Yes.
- Is the comparison `<=`, so the first log wins ties? Yes.
- Do we copy the rest of **both** logs after the loop? Yes, two small loops.
- Do we collect the output and print it once? Yes.
- Does the code work when `n = 0` or `m = 0`? Yes: the first loop does not run, and one copy loop prints everything.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the two times compared at each step, which line goes out, and the copy at the end.

[[visual:merge-chat-logs-dry-run]]

### What is the time complexity?

Each step writes one line and moves `i` or `j` forward once, so there are `n + m` steps of constant work. With reading and printing, the time complexity is `O(n + m + L)` for `L` characters in all. The brute force was `O(1440 · (n + m))`.

### What is the space complexity?

`O(L)` to keep both logs and the merged output.

### Interesting observations

- The merge never sorts. It uses the fact that each log is already in order, which is a strong promise from the statement.
- The tie rule lives in one character: `<=` or `<`.
- Fixed-width text with leading zeros sorts like numbers. Without leading zeros (`9:05`), text order would put `9:05` after `10:15`.
- Keeping each line as one string means the message, with all its spaces, can never be damaged.
- The same two-index merge works for any two ordered lists: marks, prices, roll numbers. Only the comparison changes.

### How the tests catch each wrong idea

- Splitting the line loses words in any message longer than one word, which is almost every test.
- `<` instead of `<=` fails on the first sample and on the tests built with many equal times.
- Forgetting the rest fails whenever one log ends earlier, such as the tests where every line of one log comes before the other.

### Common mistakes

- Splitting each line into parts and printing only the first word of the message.
- Using `<`, so the second log wins ties.
- Forgetting to copy the lines left in one log.
- Calling `getline` right after `cin >> m` without eating the rest of the line.
- Sorting all `n + m` lines by time with a sort that is not stable, which can swap lines with equal times.

### Edge cases our tests check

An empty first log, an empty second log, one line in all, every line of one log before the other, every line after, many equal times across both logs and inside one log, messages with many words and double spaces, `00:00` and `23:59`, and about `4·10^5` characters of chat.

### Interview follow-ups

- "What if there were `k` logs?" Merge them two at a time, or keep `k` indices and pick the earliest of `k` lines at each step.
- "What if the times were not fixed width, like `9:05`?" Turn each time into minutes before comparing.
- "What if each log was not in order?" Then a merge is not enough; you would need to sort, which comes in stage S3.
- "Can you save memory?" Yes: print each line the moment it is chosen into the output buffer, instead of first building a `merged` list.

**Reflection links a new idea to an old one: two indices walking two lists is the same move as two indices walking one word from both ends, and reading "the rest of the line" is the getline lesson from the strings module.**
