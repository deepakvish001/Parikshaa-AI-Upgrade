## Problem

**We get `n` parcel weights, each from `0` to `1000000`, and up to `50` questions `k`. For each question we must return the weight of the `k`-th lightest parcel, counting parcels of equal weight one by one, inside a function `kthSmallestValues(a, ks)`.**

```text
Input                Output
7 3                  1
4 1 4 0 9 4 1        4
3 6 1                0
```

In a line from lightest to heaviest the parcels are `0 1 1 4 4 4 9`. Place `3` holds `1`, place `6` holds `4`, and place `1` holds `0`.

The weights come from a courier hub. A shop often sends many boxes of the same size, so the same weight shows up again and again. That is not a side detail. It is the whole problem.

## Understand The Problem

Let's not jump to a solution. If we first understand the problem with a system, we make fewer mistakes later. The system is simple: read the statement slowly, break it into parts, ask small questions about the input and the output, and only then think about a method.

> **Note:** In an interview, ask your questions before you write code. Here two small answers, "are repeats counted?" and "how big is a weight?", decide the whole method. A candidate who asks them in the first minute saves ten minutes later.

Let's break the statement into its **key parts**:

- We get `n` **weights**. Many of them can be equal.
- A question `k` asks for a **place in a line**. Put every parcel in a line from lightest to heaviest, then read place `k`. Places start at `1`, not `0`.
- Parcels of equal weight are counted **one by one**. In `0 0 5`, places `1` and `2` both hold `0`. This is important: we are not asking for the `k`-th **different** weight.
- There are up to `50` questions on the **same** weights. The weights never change between questions.
- The answers are printed in the **order of the questions**, one per line.

Look at the word "line" once more. We never have to build the line. We only have to be able to **read place `k` of it**. This small difference between "build" and "read" is where a faster method hides.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> kthSmallestValues(const vector<int>& a, const vector<int>& ks) {
    // prepare something from a, once
    // for every k in ks, find the weight at place k
    return answers;
}
```

We don't know the body yet. But we know what goes in (the weights and the questions), what comes out (one weight per question), and that the work splits into two parts: **something done once**, and **something done per question**. When a problem has many questions on fixed data, this split is almost always the key.

The code that reads the input and prints the answers is already written for us. We will still look at it later, because reading input fast is a skill of its own.

### Questions about the array of weights

- Can it be empty? **No**. There is at least 1 parcel.
- How long can it be? **Up to 10^5 parcels.**
- Is it sorted? **No**. The weights come in the order the parcels arrived.
- Can weights repeat? **Yes**, often. That is the heart of the problem.

### Questions about each weight

- Can a weight be negative? **No**.
- Can it be `0`? **Yes**. An empty envelope weighs `0`, so box `0` is a real box.
- What is the biggest weight? **1000000.** Small enough to have one box per weight.

> **Note:** These questions are short, but each answer can change the method. If weights went up to `10^9`, one box per weight would need about 4 GB of memory, and we would need a different tool. If weights could be negative, `cnt[x]` would be an illegal index. The limits are not decoration. They choose the method for us.

### Questions about the questions

- How many? **At most 50.**
- Can `k` be `1`? **Yes**: the lightest parcel.
- Can `k` be `n`? **Yes**: the heaviest parcel.
- Can `k` be bigger than `n`, or `0`? **No**. So every question has an answer, and we never need to print "not found".
- Can the same `k` be asked twice? **Yes**. Each question must be answered on its own.

### Questions about the output

- One weight per question, on its own line, in the order the questions were given.
- Every answer is one of the weights in the input. We never invent a new number.
- The answer is at most `1000000`, so a plain `int` is enough. The only other numbers we will add up are counts of parcels, at most `n = 10^5`. No 64-bit type is needed.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, we write the line of parcels from lightest to heaviest, so we can read the answer with our eyes. These lines are not part of the final method. They are our **answer key**, so that we can check every idea against the truth.

### Example 1: the smallest example with a repeat

```text
weights 0 0 5,  k = 1 2 3
line:   0 0 5   ->  0 0 5
```

**Why this example?** It is the smallest example with a repeat. Places `1` and `2` both hold `0`. If our method counts each weight only once, it breaks right here. It also holds the weight `0`, which people forget is a real weight.

### Example 2: a random-looking example

```text
weights 4 1 4 0 9 4 1,  k = 3 6 1
line:   0 1 1 4 4 4 9   ->  1 4 0
```

**Why this example?** It looks random, has weights that come once (`0` and `9`), twice (`1`) and three times (`4`), and uses the weight `0`. Place `3` is the **last** `1`, and place `6` is the **last** `4`. Those "last copy" places are where an off-by-one mistake shows. The questions are also not in sorted order, so a method that only works when `k` goes up will fail.

### Example 3: all parcels equal

```text
weights 7 7 7 7 7,  k = 1 5
line:   7 7 7 7 7   ->  7 7
```

**Why this example?** Every parcel has the same weight, so every place holds `7`. A method that counts different weights finds only one weight and has no answer for `k = 5`. It is the cheapest test that catches the "distinct" mistake.

### Example 4: the same question twice

```text
weights 10 20 30,  k = 3 3
line:   10 20 30   ->  30 30
```

**Why this example?** The same question twice, and `k = n`. The second answer must not depend on the first. Any variable that a question changes and forgets to reset will show up here.

### Which example do we keep?

We will use the second example, `4 1 4 0 9 4 1` with questions `3 6 1`, for our hand runs. We pick it because it has an answer for every question, it contains the weight `0`, it has weights that repeat 1, 2 and 3 times, and it has questions that land on the last copy of a weight. It is also small: 7 parcels are easy to hold in our head, and not so small that it hides a mistake.

A good example is not too big, so we can run it by hand, and not too small, so it is not trivial. If we pick an example where every weight is different, we learn nothing about repeats.

Some observations:

- The answer is a weight from the input, and the order of the input does not matter. Only **how many parcels have each weight**.
- Place `k` is reached when we have passed `k` parcels. If we walk the weights from light to heavy and keep a **running total** of parcels passed, the answer is the first weight where that total reaches `k`.
- The questions share the same weights. So anything we prepare from the weights can be **made once** and used for all `50` questions.
- We must at least read all `n` weights, because any one of them can change the answer. So no method can be faster than `O(n)`.

### Brute force

Let's start from index 0 with the most direct idea, the one we would do by hand: to find place `k`, take out the lightest parcel, then the next lightest, and so on, `k` times. The last one we took out is the answer.

On `4 1 4 0 9 4 1` with `k = 3`:

- Take 1: the lightest is `0`. Left: `4 1 4 9 4 1`.
- Take 2: the lightest is `1`. Left: `4 4 9 4 1`.
- Take 3: the lightest is `1`. Left: `4 4 9 4`. We took `3` parcels, and the last was `1`. Answer `1`.

In C++:

```cpp
int kthByTakingOut(vector<int> left, int k) {
    int light = 0;
    for (int step = 0; step < k; step++) {
        auto it = min_element(left.begin(), left.end());
        light = *it;
        left.erase(it);
    }
    return light;
}
```

In Java:

```java
static int kthByTakingOut(ArrayList<Integer> left, int k) {
    int light = 0;
    for (int step = 0; step < k; step++) {
        int best = 0;
        for (int i = 1; i < left.size(); i++)
            if (left.get(i) < left.get(best)) best = i;
        light = left.remove(best);
    }
    return light;
}
```

This is correct, and it handles repeats without any thought, because each copy is a separate parcel. But how fast is it?

Each take-out looks at every parcel that is left. For `k = 6` on our 7 parcels, the lists have 7, 6, 5, 4, 3 and 2 parcels, so we look at `7 + 6 + 5 + 4 + 3 + 2 = 27` parcels for one question. In general, one question costs about `n + (n - 1) + ... + (n - k + 1)`, which is close to `n * k`. With `n = 10^5` and `k = 10^5` the sum is `5000050000`, about `5 * 10^9` looks, for **one** question. For 50 questions it is about `2.5 * 10^11`. A judge allows around `10^8` to `10^9` simple steps per second at best. This is **far too slow**.

The time complexity of the brute force is `O(q * n * k)` in the worst case, and the space is `O(n)` for the copy of the weights.

> **Note:** A brute force is not a waste of time. It gives us a method that is obviously correct. Later, when we have a fast method, the brute force is what we compare it with on small inputs. Write it, check it on the examples, and keep it.

There is also a good method in between: **sort** the weights once, and answer place `k` as `s[k - 1]`. Sorting costs `O(n log n)`, and every question after that costs `O(1)`. For `n = 10^5` that is only about `1.7 * 10^6` steps. This is a real, good solution (library sort comes in S3), and it is the reference answer we use to check the others. It teaches us something useful, too: **the sorted line is the answer key, and every faster idea is a way to read the sorted line without paying for a full sort.** Here, the small weights give us a way to do that in plain `O(n)`.

What could be better? Let's think about the boxes of time:

- `O(n log n)` usually means sorting (or a heap, when we need the minimum or maximum again and again). Sorting would build the line of parcels directly, and we have just seen it works.
- `O(n)` means one pass, where each step costs `O(1)`: a set, a hash table, or an array used as a table.
- `O(log n)` means binary search, which needs sorted data.
- `O(n + top)` means one pass to count and one walk over the possible values. That is exactly what a **count array** gives us, and the weights are small enough for it.

> **Note:** Don't decide too early which idea will work. Write down every idea that fits the limits, then try each one on your example. In an interview, say the list out loud. It shows that you know the tools, and the interviewer will often tell you which one they care about.

### Optimal

The brute force keeps asking "what is the lightest parcel left?". A **count array** answers that at once, for every weight. Make `top + 1` boxes, where `top` is the biggest weight, and do `cnt[x] += 1` for every parcel. Now box `v` says how many parcels weigh exactly `v`.

For our example, `top = 9`, so we make 10 boxes. After counting:

```text
v:    0 1 2 3 4 5 6 7 8 9
cnt:  1 2 0 0 3 0 0 0 0 1
```

Read the boxes from left to right, and you are reading the line of parcels: one `0`, two `1`s, three `4`s, one `9`. **Walking the count array from small to large is walking the sorted line, box by box, without building it.** The count array is the sorted line written in a short form.

Now, place `k`. Walk the boxes from `0` and keep `run`, the number of parcels we have passed. At box `v`, we pass all `cnt[v]` parcels of weight `v`, so `run += cnt[v]`. The moment `run >= k`, place `k` is inside this box, and the answer is `v`.

#### Worked example A: the sample, all 3 questions

Let's run it by hand, from box `0`, for `k = 3`:

- `v = 0`: `run = 0 + 1 = 1`. `1 >= 3`? No.
- `v = 1`: `run = 1 + 2 = 3`. `3 >= 3`? Yes. Answer `1`.

For `k = 6`, starting again from `run = 0`:

- `v = 0`: `run = 1`. No.
- `v = 1`: `run = 3`. No.
- `v = 2` and `v = 3`: `cnt = 0`, `run` stays `3`. No.
- `v = 4`: `run = 3 + 3 = 6`. `6 >= 6`? Yes. Answer `4`.

For `k = 1`:

- `v = 0`: `run = 1`. `1 >= 1`? Yes. Answer `0`.

The answers are `1 4 0`. They match the line `0 1 1 4 4 4 9` we wrote by hand, and they match the program's real output.

Here is the same story as a table. Each row is one box, and the last column is the running total after we add that box:

| v | cnt[v] | run after adding |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 2 | 3 |
| 2 | 0 | 3 |
| 3 | 0 | 3 |
| 4 | 3 | 6 |
| 5 to 8 | 0 | 6 |
| 9 | 1 | 7 |

Now every question is a search in the last column. Place `3`: the first row where the total is at least `3` is `v = 1`. Place `6`: the first row at least `6` is `v = 4`. Place `1`: the first row at least `1` is `v = 0`. The last total is `7 = n`, as it must be, because every parcel is passed exactly once.

#### Worked example B: the sample with the biggest weight

The second sample is `1000000 0 1000000 1000000 0` with questions `2 3`. The line is `0 0 1000000 1000000 1000000`, so the expected output is `0 1000000`. Here `top = 1000000`, so we make `1000001` boxes, and only 2 of them are full: `cnt[0] = 2` and `cnt[1000000] = 3`.

For `k = 2`: at `v = 0`, `run = 2`, and `2 >= 2`, so the answer is `0`. The 2nd parcel is the **last** parcel of box `0`. This is why the stop rule must be `>=`.

For `k = 3`: at `v = 0`, `run = 2`, and `2 >= 3` is false. Boxes `1` to `999999` are empty and add `0`, so `run` stays `2`. At `v = 1000000`, `run = 2 + 3 = 5`, and `5 >= 3`, so the answer is `1000000`. The 3rd parcel is the **first** parcel of the next full box.

This example shows two things. First, the answer can sit in the very last box, so the walk must be allowed to reach `top`. Second, nearly all the boxes are empty here. The answer is still correct, because empty boxes add `0`. In C++ or Java, walking them costs about `5 * 10^7` steps in all, which is fine; the Python code skips them (see the Note below).

#### Worked example C: two heavy groups

Take `2 2 2 9 9 9` with questions `3 4 6`. The line is `2 2 2 9 9 9`, and the expected output is `2 9 9`. The count array has `top = 9`, with `cnt[2] = 3` and `cnt[9] = 3`, and all other boxes are `0`.

- `k = 3`: boxes `0` and `1` are empty, `run = 0`. At `v = 2`, `run = 3`, and `3 >= 3`. Answer `2`. The 3rd parcel is the last `2`.
- `k = 4`: at `v = 2`, `run = 3`, and `3 >= 4` is false. Boxes `3` to `8` are empty. At `v = 9`, `run = 6`, and `6 >= 4`. Answer `9`. The 4th parcel is the first `9`.
- `k = 6`: the same walk, `run = 3` at `v = 2`, then `run = 6` at `v = 9`, and `6 >= 6`. Answer `9`. The 6th parcel is the last `9`, which is `k = n`.

The output is `2 9 9`, the same as the line. Look at what this example tests: the boundary between two weights (`k = 3` and `k = 4` are neighbours with different answers), and `k = n`. Both are exactly the places where a wrong stop rule fails.

#### Why is this always right? A proof sketch

A few examples are not a proof. Let's argue it for **every** input.

Let `P(v)` be the number of parcels with weight at most `v`. After we add box `v`, our variable `run` equals `P(v)`. This is true at the start (`run = 0` before any box), and each step adds `cnt[v]`, the number of parcels of weight exactly `v`. So `run` is always the number of parcels passed.

Now think about the sorted line. Its first `P(0)` places hold `0`, its next places up to `P(1)` hold `1`, and so on. So the places that hold weight exactly `v` are numbers `P(v - 1) + 1` up to `P(v)`. That is exactly `cnt[v]` places, and if `cnt[v] = 0`, there are no places at all.

So place `k` holds weight `v` exactly when `P(v - 1) < k <= P(v)`. Our walk stops at the **first** `v` with `P(v) >= k`. For that `v`, the box before it has `P(v - 1) < k`, because otherwise we would have stopped earlier. So `P(v - 1) < k <= P(v)`, and place `k` holds `v`. That is the proof.

One more check: does the walk always stop? `P` never goes down, and `P(top) = n`. Since `k <= n`, some box reaches `k`. The walk stops, and it never runs past box `top`.

An empty box has `P(v) = P(v - 1)`. It can never be the **first** box where the total reaches `k`, because the total did not change. That is why skipping empty boxes is safe.

> **Note:** A proof sketch has a pattern that you can reuse: name the quantity your loop keeps (`run` is `P(v)`), say what the answer means in terms of that quantity (`P(v - 1) < k <= P(v)`), and show the loop stops at the right place. For loops that count or add up, this works almost every time.

#### The wrong turns

Now let's look at the wrong turns, because each one is a mistake that learners really make. We ran each wrong idea as a real program on the sample, so the outputs below are not guesses. The right output is `1 4 0`.

**Wrong turn 1: counting boxes, not parcels.** A quick version writes `run += 1` for every full box, thinking "one more weight passed". On our example for `k = 3`, it passes box `0` (run `1`), box `1` (run `2`), box `4` (run `3`), and answers `4`. For `k = 6`, there are only 4 full boxes, so it never reaches `6` and prints its "not found" marker, `-1`. For `k = 1` it answers `0`. The real output is:

```text
4
-1
0
```

**But this is the wrong answer!** It found the 3rd **different** weight. The two parcels of weight `1` were counted as one. On `0 0 5` with `k = 1 2 3` it prints `0 5 -1`, while the right output is `0 0 5`. **Lesson: a box holds `cnt[v]` parcels, so the total grows by `cnt[v]`, not by `1`.**

**Wrong turn 2: `>` instead of `>=`.** If we stop when `run > k`, then for `k = 3` the total `3` at box `1` is not enough, and we walk on to box `4`, where `run = 6`. We answer `4`, the weight at place `4`. Place `3` was the **last** parcel of weight `1`, and `run == k` means exactly that: the `k`-th parcel is the last one in this box. The real output on the sample is:

```text
4
9
1
```

For `k = 6` the total `6` at box `4` is not `> 6`, so we go on to box `9` and print `9`. For `k = 1` the total `1` at box `0` is not `> 1`, so we go on and print `1`. All three answers are the weight at place `k + 1`. Worse, for `k = n` the total never goes past `n`, so the walk ends with no answer. On `4 3 2 1 0` with `k = 1 2 3 4 5` this version prints `1 2 3 4 -1` instead of `0 1 2 3 4`. **Lesson: "we have passed at least `k` parcels" is `run >= k`.**

**Wrong turn 3: one total for all questions.** If `run` is made once, before the loop over questions, the second question starts with the total from the first. On the sample, the first question `k = 3` gives `1` correctly and leaves `run = 3`. The second question `k = 6` starts at `run = 3`, adds `1` at box `0` to get `4`, and adds `2` at box `1` to get `6`, so it stops at weight `1`, not `4`. The real output is:

```text
1
1
0
```

On `10 20 30` with questions `3 3`, the second answer comes out as `0` instead of `30`. **Lesson: everything that belongs to one question is made inside the loop over questions.**

**Wrong turn 4: one box too few.** If we make `top` boxes instead of `top + 1`, the heaviest parcel writes into box `top`, which does not exist. In Python this is an `IndexError: list index out of range` on the very first run of the sample. In C++ it is undefined behaviour: the program may print the right answer today and crash tomorrow. **Lesson: values `0` to `top` are `top + 1` values.**

**Wrong turn 5: using the question as an index.** A tempting shortcut after sorting is `s[k]` instead of `s[k - 1]`. On the sample it prints `4 9 1`. That is the **same** wrong output as wrong turn 2, from a different bug. **Lesson: when an output is wrong, do not guess the cause from the output alone. Trace the code on a small input and watch the variables.**

> **Note:** Notice what happened with wrong turns 2 and 5. Two different bugs gave the same wrong output. That is why "it matches on the sample" is weak proof, and why our test set has questions that land exactly on the **last** copy of a weight, the first copy of the next weight, and `k = 1` and `k = n`.

#### Recap

Let's recap what we found:

1. Count the weights once: `cnt` of size `top + 1`.
2. For each question, set `run = 0` and walk `v` from `0` to `top`.
3. Add `cnt[v]` to `run`, and stop at the first `v` with `run >= k`.

In equation form: the answer is the smallest `v` with `cnt[0] + cnt[1] + ... + cnt[v] >= k`.

In pseudocode:

```text
top = largest weight
cnt = top + 1 boxes of 0
for x in a: cnt[x] += 1
for k in ks:
    run = 0
    for v = 0 .. top:
        run += cnt[v]
        if run >= k: answer v, stop this walk
```

#### How fast is it?

Counting is `O(n)`. Each walk is at most `top + 1`, about `10^6` steps, and there are at most `50` walks, so about `5 * 10^7` simple steps. In C++, Java, C and JavaScript that is well inside the time limit. The total time is `O(n + q * top)`.

Be honest about the comparison with sorting. Sorting is `O(n log n)`, about `1.7 * 10^6` steps for `n = 10^5`, which is less than `5 * 10^7`. So for **these** limits, both methods pass, and sorting is not slower. The count array is still worth learning, for 3 reasons. It does not need a sort at all, so it is `O(n)` when `top` is small. It is the base of **prefix sums over counts**, which we use below to answer a very large number of questions. And the same boxes answer other questions (how many different weights, which weight is the most common) with no extra idea.

There is another way, from the lesson: write each `v` out `cnt[v]` times and you get the sorted line in `O(n + top)`. This is counting sort. Then each question is `s[k - 1]`, `O(1)`, and the total is `O(n + top + q)`, which is less than the walk's `O(n + q * top)`. We still learn the walk, because it needs no other array of `n` values (it works on a stream, see the follow-ups), and its running total and stop rule are the base of prefix sums and of finding the `k`-th value when weights change (Fenwick tree).

> **Note:** In Python, `5 * 10^7` loop steps is slow. Empty boxes never change `run`, so the Python code first makes a short list of the full boxes, once, and each question walks only that list. The idea is the same; we just skip boxes that add `0`. The C++ and Java `continue` only skips the add: their loop still visits every box, which is fast enough there. In Python the list of full boxes has at most `n` entries, so a Python walk is at most `min(n, top + 1)` steps.

#### Reading the input: C++ and Java

The input has 3 lines: `n` and `q`, then `n` weights, then `q` questions. The reading code is already written in the starters, but a good learner can write it. Here are the full programs that read the three lines and print their sizes back. Use them as templates for any problem with this shape.

In C++, turn off the link between `cin` and the C input, and untie `cin` from `cout`. This makes reading `10^5` numbers fast:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), ks(q);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < q; j++) cin >> ks[j];
    cout << a.size() << ' ' << ks.size() << '\n';
    return 0;
}
```

In Java, do not use `Scanner` for large input; it is slow. Use `BufferedReader` with `StringTokenizer`. The class is named `Main`:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        int[] a = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int[] ks = new int[q];
        st = new StringTokenizer(br.readLine());
        for (int j = 0; j < q; j++) ks[j] = Integer.parseInt(st.nextToken());
        System.out.println(a.length + " " + ks.length);
    }
}
```

Two habits help here. First, print all answers with one `StringBuilder` (Java) or one `'\n'` per line (C++), never `endl`, because flushing 50 lines again and again is a small cost, but flushing `10^5` lines is not. Second, read exactly as many numbers as the first line promises. The Java reader above takes one line for each list, so it needs the lines exactly as the format says. The C++ reader ignores line breaks completely, so it is more forgiving.

> **Note:** Fast input is not a trick for experts. It is a habit. When the input has `10^5` numbers, a slow reader can use more time than your whole algorithm.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the count array size the largest weight **+ 1**? Yes, so the heaviest parcel has a box.
- Do we add `cnt[v]`, not `1`? Yes, every parcel counts.
- Is the stop test `run >= k`? Yes, so the last copy of a weight is found.
- Is `run` set to `0` at the start of every question? Yes, inside the loop over `ks`.
- Can `run` overflow? No. It is at most `n = 10^5`, far below the `int` limit.
- Is every question answered? Yes, because `k <= n` and the walk reaches every box.
- Are the answers printed in the order of the questions? Yes, we push each answer in the loop.
- Is the weight `0` handled? Yes, box `0` exists, and the walk starts there.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the walks on the first sample: for each question the running total climbs box by box until it reaches `k`.

[[visual:kth-walk-dry-run]]

### What is the time complexity?

Finding `top` and counting take `O(n)`. Each question walks at most `top + 1` boxes, so `q` questions take `O(q * top)`. In all, the time complexity is `O(n + q * top)`, about `5 * 10^7` steps at most.

### What is the space complexity?

`O(top)` extra for the count array, about 4 MB of `int` when `top = 1000000`.

### Interesting observations

- The count array **is** the sorted line, written in a short form: "one `0`, two `1`s, three `4`s". The walk never sorts and never builds the line; if you do want the line, write each `v` out `cnt[v]` times (counting sort).
- The work done once (counting) is shared by every question. This split, "prepare once, answer many", comes back again and again.
- The running total at box `v` is "how many parcels weigh `v` or less". The answer to place `k` is the first `v` where that total reaches `k`.
- The same walk finds the lightest parcel (`k = 1`), the heaviest (`k = n`), and the middle one (`k = (n + 1) / 2`, the median). On the sample, `n = 7`, so the median is place `4`, and the line `0 1 1 4 4 4 9` gives `4`.
- The stop rule `run >= k` is the one place where the repeats matter. Every wrong turn above is a mistake about repeats or about the start of a walk.

### Two variants, solved

Variants are the best practice after a problem. We solve 2 of them here, and we check each answer against the line.

**Variant 1: the `k`-th heaviest.** Mrs. Desai now asks for the `k`-th **heaviest** parcel. Take the weights `3 8 3 3 8 5 5 3` with questions `1 3 5 8`. The line from lightest to heaviest is `3 3 3 3 5 5 8 8`. Read from the heavy end: place `1` from the end is `8`, place `3` from the end is `5`, place `5` from the end is `3`, and place `8` from the end is `3`. The expected output is `8 5 3 3`.

There are 2 ways to solve it. The first way: the `k`-th heaviest of `n` parcels is the `(n - k + 1)`-th lightest. Here `n = 8`, so the questions `1 3 5 8` become `8 6 4 1`. Our original program on the weights `3 8 3 3 8 5 5 3` with the questions `8 6 4 1` prints `8 5 3 3`, which is the expected output. The second way: walk the boxes from `top` down to `0`. The counts here are `cnt[3] = 4`, `cnt[5] = 2` and `cnt[8] = 2`. For `k = 3`, we start at `v = 8` with `run = 2`, which is below `3`, then go to `v = 5` with `run = 4`, and `4 >= 3`, so the answer is `5`. The same stop rule works. Only the direction changes.

**Variant 2: how many parcels weigh at most `w`?** Now each question is a weight `w`, and the answer is how many parcels weigh `w` or less. This is the running total itself. On the sample `4 1 4 0 9 4 1` the totals are `1 3 3 3 6 6 6 6 6 7` for `w = 0` to `9`. So `w = 0` gives `1`, `w = 1` gives `3`, `w = 3` gives `3`, `w = 4` gives `6`, `w = 8` gives `6` and `w = 9` gives `7`. If we store these totals once, in an array called `pre`, every question is one array read: `pre[w]`, in `O(1)`.

This variant is the **reverse** of our problem. Ours asks "which weight is at place `k`". This one asks "how many places does weight `w` fill up to". Seeing both as the same table, read in 2 directions, is the real lesson.

### Common mistakes

Each mistake below is a real wrong program that learners write. The verdict is what the judge shows on the hidden tests.

- Adding `1` per full box instead of `cnt[v]`, which finds the `k`-th **different** weight. Verdict: **Wrong Answer** on the very first sample, since `k = 6` prints `-1`.
- Stopping at `run > k`, which gives place `k + 1` when place `k` is the last copy of a weight, and gives no answer at all for `k = n`. Verdict: **Wrong Answer** on the first sample (`4 9 1`).
- Making `run` once for all questions, so later answers come out too small. Verdict: **Wrong Answer**, and it hides when there is only 1 question. It shows up when the questions are 2 or more.
- Making `top` boxes instead of `top + 1`, so the heaviest parcel writes outside the array. Verdict: **Runtime Error** in Python and Java, and undefined (maybe passing, maybe crashing) in C++.
- Clearing or rebuilding the count array for every question. It is correct, but it wastes time: the weights never change. Verdict: **Accepted** on small tests, but a **Time Limit Exceeded** risk when `n = 10^5` and `q = 50`.
- Taking out the lightest parcel `k` times, the brute force. Verdict: **Time Limit Exceeded** on the large tests, about `5 * 10^9` looks for a single question.
- Using `s[k]` instead of `s[k - 1]` after sorting. Verdict: **Wrong Answer**, the same output as the `>` mistake.
- Walking all `10^6` boxes in Python without skipping empty boxes. Verdict: **Time Limit Exceeded**, because `50` walks of `10^6` steps is `5 * 10^7` steps of slow interpreted code.

### Edge cases our tests check

One parcel; the weights `0` and `1000000`; all parcels the same weight; all weights different with `k = n`; places that are the last copy of a weight and the first copy of the next; the same question asked several times; and long inputs of `100000` parcels with `50` questions.

### Related problems

- `values-seen-k-times`: the same count array, a different test on each box.
- `how-many-unique`: walk the boxes and count the full ones; that is the "different weights" count from wrong turn 1, used on purpose.
- `most-common-mark`: walk the boxes and keep the biggest one.

Solve them in this order. The first only changes what you do with each box. The second counts the boxes. The third keeps a maximum over the boxes. Together they show that one count array can answer many different questions.

### Interview follow-ups

- **"There are `10^5` questions."** Walking `10^6` boxes per question is now too slow: `10^5 * 10^6 = 10^11` steps. Build the sorted line once from the counts: write each `v` out `cnt[v]` times, in `O(n + top)`. Then place `k` is `s[k - 1]`, `O(1)`, and the total is `O(n + top + q)`. If you want to save memory (the line has `n` values), make the running totals once, in one walk, and store them in a second array `pre`. For the sample it is `1 3 3 3 6 6 6 6 6 7`. The answer to place `k` is the **first** index where `pre` is at least `k`, and since `pre` never goes down, we can find it by binary search in `O(log top)`. The total becomes `O(n + top + q log top)`. You will learn the fast search, binary search, in stage S3. The idea to carry away: a running total over counts is a sorted list, and a sorted list can be searched fast.
- **"The weights go up to `10^9`."** One box per weight is impossible. Sort the weights once, and place `k` is simply `s[k - 1]`. If only 1 question is asked, a selection method that finds the `k`-th in `O(n)` on average is faster than a full sort.
- **"The weights come as a stream and you cannot store them."** If the values are small, the count array still works, because it stores `top + 1` numbers, not `n`. This is a real advantage over sorting. If the values are large and `k` is known in advance, keep a max-heap of the `k` smallest values seen so far (`O(k)` memory). For any `k` with no storage at all, only an approximate answer is possible (a quantile sketch).
- **"Give the `k`-th heaviest instead."** Walk the boxes from `top` down to `0`, or ask for place `n - k + 1`. We solved this above.
- **"The weights change between questions."** Each change moves 1 parcel from one box to another, which is 2 array writes. The simple walk still answers correctly after each change. For many changes and many questions, a structure that keeps prefix sums while updating (a Fenwick tree) is the next step. Name it, and say you know it is a later topic.
- **"Why not a hash map?"** A hash map would store only the full boxes, which is good when `top` is huge and the values are few. But a walk over a hash map is not in sorted order, so we would have to sort the keys first. For `top = 10^6`, the plain array is simpler and faster.

### Revision card

- **Idea:** one box per weight, count once, walk the boxes with a running total.
- **Stop rule:** the first `v` with `run >= k`.
- **Cost:** `O(n + q * top)` time, `O(top)` space.
- **Three traps:** adding `1` instead of `cnt[v]`, `>` instead of `>=`, and not setting `run` back to `0` for each question.

**Reflection links a new idea to an old one: a count array is a sorted list in short form, and a running total over it turns "the `k`-th one" into "the first box where the total reaches `k`".**
