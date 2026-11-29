## Problem

**Times of the day are written as `h:m:s` without leading zeros. Print them from the earliest to the latest, each as `HH:MM:SS` with 2 digits in every part.**

```
Input:
5
10:0:0
9:30:15
9:5:0
23:59:59
0:0:7

Output:
00:00:07
09:05:00
09:30:15
10:00:00
23:59:59
```

7 seconds after midnight is the earliest time. Then come the 2 times in the 9 o'clock hour: 9 hours 5 minutes before 9 hours 30 minutes. Then 10 o'clock, and the last second of the day. Every part of the output has 2 digits, so 9:5:0 is printed as 09:05:00.

## Understand The Problem

Let's not jump to code. The input is text, and text has its own idea of order. Let's read slowly and ask questions first.

> **Note:** In an interview, when the input is a time, a date or a version number, ask: "is it written with a fixed width?" Text with a fixed width often sorts correctly as text. Text without it almost never does.

Break the statement into parts:

- **A time has 3 parts: hours, minutes and seconds.** They are separated by `:`.
- **No leading zeros in the input.** 5 minutes is written `5`, not `05`. So the parts have 1 or 2 digits.
- **All times are from the same day.** There is no "after midnight, next day". 0:0:0 is the earliest possible time.
- **Equal times are kept.** If 2 trains arrive at 12:0:0, the output has 12:00:00 on 2 lines.
- **The output has a fixed format.** Exactly 2 digits per part, so 8 characters per line.

The shape of the solution, before we know it:

```
read n times -> put them in time order -> print each as HH:MM:SS
```

### Questions about the input

- How many times? **From 1 to 10^5.**
- What range do the parts have? **Hours 0 to 23, minutes 0 to 59, seconds 0 to 59.**
- Can a part be 0? **Yes.** Midnight is `0:0:0`.
- Can the same time appear more than once? **Yes.**
- Is the input always well formed? **Yes.** Every line is 3 whole numbers joined by 2 colons.
- What if a line did have a leading zero, like `09:05:00`? **It can't here.** But our solution would still be right, because it reads each part as a number, and the number 05 is just 5.

### Questions about the output

- How many lines? **`n`, one per time,** equal times included.
- What exactly does a line look like? **`HH:MM:SS`.** 9:5:0 becomes 09:05:00, and 23:59:59 stays as it is.
- Is the output unique? **Yes.** Equal times print the same line.

Now we know the 2 jobs: put the times in the right order, and print them in the right format. Let's take them one at a time.

## Coming Up With The Solution

Let's order a few small lists by hand.

**Example 1:** `10:0:0, 9:30:15, 9:5:0, 23:59:59, 0:0:7` → `00:00:07, 09:05:00, 09:30:15, 10:00:00, 23:59:59`.

**Why this example?** It mixes hours with 1 digit and with 2 digits, and minutes with 1 digit and with 2 digits. That is exactly where text and time disagree.

**Example 2:** `12:0:1, 12:0:0, 7:7:7, 12:0:0` → `07:07:07, 12:00:00, 12:00:00, 12:00:01`.

**Why this example?** It has 2 equal times, and 2 times that differ only in the seconds. A rule that forgets the seconds, or drops duplicates, fails here.

**Example 3:** `1:59:59, 2:0:0, 1:9:59` → `01:09:59, 01:59:59, 02:00:00`.

**Why this example?** 1:59:59 and 1:9:59 have the same hour, and only the minutes, 59 and 9, decide. As text, "59" starts with 5, which is less than 9. As numbers, 9 is less than 59.

How did we order them by hand? We compared the hours first. Only when the hours were equal did we look at the minutes, and only when those were equal too, at the seconds. That is the same 3-level rule as sorting edges by w, then u, then v. But here there is an even simpler way.

Think of a clock as a counter of seconds since midnight. 9:5:0 is 9 hours and 5 minutes, which is 9 · 3600 + 5 · 60 + 0 = 32700 seconds. 9:30:15 is 9 · 3600 + 30 · 60 + 15 = 34215 seconds. The earlier time has the smaller number.

Observations:

- Every time of the day is 1 whole number from 0 to 86399. There are 24 · 60 · 60 = 86400 seconds in a day.
- Comparing 2 times is then comparing 2 numbers.
- The text, with its missing zeros, only matters when we read and when we print. In between, we work with the number.

### Brute force

The plain way is again what you do with cards: find the earliest time, write it down, remove it, repeat.

```
while times are left:
    best = the first time left
    for each time t left:
        if t is earlier than best:     # hours, then minutes, then seconds
            best = t
    print best as HH:MM:SS and remove it
```

It is correct: every round prints the time that should come next. But it compares about n · (n − 1) / 2 pairs. For n = 10^5 that is about 5 · 10^9 comparisons, which takes seconds in C++ and minutes in Python. The time limit is 1 second.

> **Note:** Selection sort is a good brute force because it is easy to get right. Use it to test the real solution on small inputs, not to submit.

### Optimal

We use the library sort, about n · log2(n) ≈ 1.7 · 10^6 comparisons for n = 10^5. We only have to decide what the sort compares.

Here is the tempting wrong turn first. The times are already strings. Every language can sort strings. So why not sort the lines as they are, and only add the zeros when printing? **But this gives the wrong answer!** Strings are compared character by character, from the left, like words in a dictionary. Look at "10:0:0" and "9:30:15". The first characters are '1' and '9', and '1' < '9'. So the text sort puts 10:0:0 first, before every time in the 9 o'clock hour. On Example 1 the text order is:

```
0:0:7
10:0:0
23:59:59
9:30:15
9:5:0
```

That is wrong in 4 of the 5 places. Even 9:30:15 and 9:5:0 are swapped: after "9:" the text compares '3' with '5', and 30 minutes is put before 5 minutes. Text order agrees with time order only when every part has the same width.

**Parse once, in the constructor.** So we turn each line into a number when we read it, and we keep that number in a small type:

```cpp
struct Time {
    int sec;
    Time(int h, int m, int s) : sec(h * 3600 + m * 60 + s) {}
    bool operator<(const Time& o) const { return sec < o.sec; }
};
```

In Java a record fits again: `record Time(int sec) implements Comparable<Time>`, with `compareTo` returning `Integer.compare(sec, o.sec)`, and a small `static Time of(int h, int m, int s)` that does the conversion.

Here `return sec - o.sec;` would actually be safe, because both values lie between 0 and 86399, and their difference can't overflow. Still, the reference uses `Integer.compare`. A habit that is always right is better than a shortcut you must check every time. The next problem with a bigger range would punish the shortcut, as the edge list problem showed.

Let's convert all of Example 1. 10:0:0 is 36000 seconds. 9:30:15 is 34215. 9:5:0 is 32700. 23:59:59 is 23 · 3600 + 59 · 60 + 59 = 86399, the last second of the day. 0:0:7 is 7. Sorted, the numbers are 7, 32700, 34215, 36000, 86399. That is exactly the expected order, and the 10 o'clock time is now clearly after both 9 o'clock times.

Why a type, if it holds just 1 `int`? Because the type says what the number means. A `Time` knows how to compare itself, and it knows how to print itself as HH:MM:SS. Nobody can mix a `Time` up with a count of trains, and the conversion is written in exactly 1 place, the constructor. In C++ the type costs nothing: a `vector<Time>` takes the same 4 bytes per element as a `vector<int>`.

Why parse when reading, and not inside the compare function? The sort calls the compare function about 1.7 · 10^6 times, and each time 2 times are compared. If the compare function parsed the text, it would parse about 3.4 · 10^6 strings instead of 10^5. Doing the work once, when the object is built, is a habit worth keeping.

**Why does the number keep the order?** Let's prove it. Take 2 times, (h1, m1, s1) and (h2, m2, s2). Say h1 < h2. The biggest number the first time can have is with m1 = 59 and s1 = 59:

```
t1 <= h1 * 3600 + 59 * 60 + 59 = h1 * 3600 + 3599 < (h1 + 1) * 3600 <= h2 * 3600 <= t2
```

So the earlier hour always gives the smaller number, whatever the minutes and seconds are. When the hours are equal, the same argument works for the minutes, since s ≤ 59 adds less than 60. And when both are equal, the seconds decide directly. Let's check the case from Example 3, where the hour changes: 1:59:59 is 3600 + 3540 + 59 = 7199, and 2:0:0 is 7200. They are 1 second apart, and the order is right. The number compares exactly like the 3-level rule. The reason is that each part stays below the size of the step above it: seconds below 60, minutes below 60.

**Printing.** After the sort, each number is turned back into parts:

```
hours   = sec / 3600
minutes = sec / 60 % 60
seconds = sec % 60
```

For 32700: 32700 / 3600 = 9, then 32700 / 60 = 545 and 545 % 60 = 5, and 32700 % 60 = 0. That is 9, 5, 0, printed as 09:05:00.

The second wrong turn hides here. If you print the parts with plain `to_string` or `+`, you get 9:5:0 again. The numbers are in the right order, but the lines are wrong, and an exact checker rejects them. Every part needs 2 digits. In C you write `%02d`. In C++ and Java the references add the 2 digits by hand: `'0' + part / 10`, then `'0' + part % 10`. That also avoids `String.format`, which is slow when called 3 · 10^5 times.

A third wrong turn is a compare rule with a missing level. A `compareTo` that checks hours and minutes but forgets the seconds says that 12:0:1 and 12:0:0 are equal. Java's stable sort then keeps them in input order, and Example 2 prints 12:00:01 before 12:00:00. With the single number, there are no levels to forget.

**Reading the input.** In C++ and Java the references read the input byte by byte. A number is a run of digits, and anything else, a space, a newline or a `:`, just ends it. So `9:5:0` is read as the 3 numbers 9, 5 and 0, with no string ever built. `scanf("%d:%d:%d", &h, &m, &s)` in C or C++ also works and is easy to read. In Java, `line.split(":")` works too, but it builds 3 new strings for every line, 3 · 10^5 small objects in all. That is fine at this size, just slower than reading bytes.

**Equal times.** 2 equal times print the same line, so it does not matter which of them comes first. Here a sort that is not stable, like `std::sort`, is perfectly fine. Stability only matters when equal keys can belong to different items, as in a list of trains with names.

**Another correct way.** If you first rewrite every time with leading zeros, as "09:05:00", then the strings all have the same width, and text order is time order. That works, and it is a fine answer. But each comparison now looks at up to 8 characters, and you still parse every line to add the zeros. The number is simpler.

**Value or reference.** In C++, `vector<Time>` stores the numbers right inside the vector, and `operator<` compares 2 `int` values. In Java, `Time[]` stores references to separate record objects on the heap. Sorting moves the references. For 10^5 small objects that is fast enough. If you need every bit of speed in Java, store the seconds in an `int[]` and call `Arrays.sort` on it, which sorts the numbers themselves.

**Python and JavaScript.** Python's reference stores plain `int` seconds in a list and sorts it; `f"{x:02d}"` prints 2 digits. JavaScript has a trap of its own: `[10, 9].sort()` gives `[10, 9]`, because the default sort compares **as text**, just like our wrong turn. The reference uses an `Int32Array`, whose sort compares numbers.

## Writing The Solution

The plan is clear. Sanity checks before the code:

- Is every time parsed **once**, into seconds, when it is read?
- Does the type compare by **the number**, not by the text?
- Is the conversion back right: **sec / 3600, sec / 60 % 60, sec % 60**?
- Does every part print with **2 digits**?
- Are equal times all printed?
- Is the input read fast and the output built in 1 string? There can be 10^5 lines, about 900 KB of output.

[[code-tabs]]

The C++ and Java code is the same line by line: read 3 numbers, build 1 `Time`, sort, write each with 2 digits per part. Both readers treat `:` like a space, so `9:5:0` is just the 3 numbers 9, 5 and 0. C uses the same struct with `qsort` and prints with `%02d`.

> **Note:** "Parse at the edges" is a rule worth keeping. Turn the input text into real values as soon as you read it, work with the values, and turn them back into text only when you print.

## Testing / Reflection

Let's run the code on 4 arrivals: `10:5:0`, `9:45:9`, `10:0:30` and `9:45:9`. We watch each time become a number, the sort, and each number become a line.

[[visual:clock-dry-run]]

10:5:0 becomes 36300 seconds, 9:45:9 becomes 35109, and 10:0:30 becomes 36030. The second 9:45:9 is 35109 again. The sorted numbers are 35109, 35109, 36030, 36300. They print as 09:45:09 on 2 lines, then 10:00:30 and 10:05:00. As text, "10:0:30" would have come first.

**Time complexity:** O(n log n) for the sort, about 1.7 · 10^6 comparisons of 2 `int` values for n = 10^5, plus O(n) to read and print.

**Space complexity:** O(n) for the times and the output.

Interesting observations:

- **The format and the value are 2 different things.** "9:5:0" and "09:05:00" are the same time. Sort by the value, print in the format.
- **A small type can hold just 1 field.** Its job is to give that field a meaning, a compare rule and a way to print.
- **Text sorts like a dictionary.** That is right for names, and wrong for numbers of different widths.

How we tested it:

- The brute force, comparing (hours, minutes, seconds) one level at a time, checked every small test.
- Tests with hours, minutes and seconds of 1 and 2 digits catch the text sort.
- Tests whose times differ only in the seconds catch a compare rule without seconds. Every output line checks the leading zeros.
- 3 large tests with 10^5 times each, one with only 4 different times, check speed and equal times.

Common mistakes:

- Sorting the input lines as text.
- Printing 9:5:0 instead of 09:05:00.
- Forgetting the seconds in `compareTo`.
- Parsing the text inside the compare function, again and again.
- In JavaScript, calling `.sort()` on numbers without a compare function.

Related problems in this chapter: `edge-list-sort` (the same kind of rule, written as 3 levels in `operator<`) and `fraction-ladder` (a type whose compare rule must stay in exact whole numbers).

Interview follow-ups:

- **Can we beat O(n log n)?** Yes. There are only 86400 possible values. Count how many times each value appears in an array of 86400 counters, then walk the array from 0 to 86399 and print each value as often as it was counted. That is counting sort, O(n + 86400).
- **What is the longest wait between 2 trains?** Sort, then look at the differences of neighbours: the biggest `t[i + 1] − t[i]` is the answer. With seconds as numbers, a difference is just a subtraction.
- **What if the log covers several days, with a day number in front?** Add the day as the top level: sec = day · 86400 + h · 3600 + m · 60 + s. With up to 10^5 days that passes 8.6 · 10^9, so it needs `long long` / `long`.
- **What if the timetable must show how many trains came at each time?** After sorting, equal times sit next to each other. Walk the list once, count each run of equal numbers, and print the time with its count. That is O(n) after the sort.
- **What if times have milliseconds, `h:m:s.ms`?** Use milliseconds since midnight: the same idea with one more level, up to 86399999, which still fits in an `int`.

**Revision card:** parse h:m:s once into sec = h · 3600 + m · 60 + s; a Time type compares by sec; library sort; print with 2 digits per part, `%02d`; never sort the raw text.

**Read the text once, sort the numbers, and write the text back at the end. The clock only cares about the value, and the reader only cares about the format.**
