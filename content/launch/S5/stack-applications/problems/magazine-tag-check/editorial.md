## Problem

**A page is a list of tags like `<poem>` and `</poem>`. Each closing tag must close the newest open part with the same name, and nothing may stay open. Print `OK d` with the deepest nesting `d`, or `BAD i` with the position of the first mistake (`m + 1` if parts are left open).**

```text
Input                                      Output
2                                          OK 2
6                                          BAD 3
<sec> <poem> </poem> <ad> </ad> </sec>
4
<a> <b> </a> </b>
```

In the first page the poem and the ad sit inside the section: at most 2 parts are open at once. In the second page, tag 3 is `</a>`, but the newest open part is `<b>`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For any "matching" problem, ask about the three ways it can fail: "a closer with nothing open?", "a closer of the wrong kind?", "openers left at the end?". Here each one has its own answer, so you must tell them apart.

Let's break the statement into its **key parts**:

- This is bracket matching, but the "kinds" are **names**, and there can be any number of them.
- A closing tag must match the **newest** open part, not just any open part with that name.
- If something fails, we report the **position** of the first closing tag that does not fit, counting from 1.
- If nothing fails but parts are still open, the answer is `BAD m+1`: the mistake is "after the last tag".
- If the page is correct, we also report the **depth**: the largest number of parts open at the same time.

Before any logic, let's write the shape of the function we will fill in:

```cpp
string checkTags(const vector<string>& tokens) {
    // stack of open names, and the deepest size seen
    // return "OK d" or "BAD i"
}
```

### Questions about the input

- Can the same name be open twice, one inside the other? **Yes**, like `<i> <i> </i> </i>`.
- Can a page start with a closing tag? **Yes.** Then the answer is `BAD 1`.
- Can names share a beginning, like `a` and `ab`? **Yes.** Compare the **whole** name.
- How deep can the nesting go? Up to `2.5 · 10^4`.

### Questions about the output

- Is the depth printed for a wrong page? **No.** Only `BAD i`.
- If there are several mistakes, which one counts? **The first** closing tag that does not fit. We stop there.
- Can `BAD m+1` happen together with an earlier mistake? **No.** An earlier mistake is reported first.

### How do we read one tag?

Each tag is one token with no spaces inside, so reading tokens split by spaces gives one tag at a time. Its first character is always `<` and its last is always `>`. If the second character is `/`, it is a closing tag, and the name runs from the third character to the one before `>`. Otherwise it is an opening tag, and the name runs from the second character to the one before `>`. For `</poem>` the name is `poem`; for `<poem>` it is also `poem`. Getting this slicing right in every language is a small but real part of the work: an off-by-one here turns `poem` into `oem` or `poem>`, and then no closing tag ever matches.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
<a> <b> </b>        ->  BAD 4
```

**Why this example?** Every closing tag fits, but `<a>` is never closed. The mistake is found only after the last tag, so the position is `m + 1 = 4`.

```text
<poem> <ad> </poem> </ad>   ->  BAD 3
```

**Why this example?** Each name is opened once and closed once. If you only count per name, everything looks fine. The **order** is wrong: `</poem>` comes while `<ad>` is the newest open part.

```text
<a> </a> <a> </a>   ->  OK 1
```

**Why this example?** The same name opens twice, but never inside itself. The depth is the largest number open **at the same time**, which is 1, not the number of opening tags.

We will use the first sample for the hand run: a correct page with nesting, and a page with crossing tags.

Some observations:

- The newest open part is the only one that may be closed now. That is **LIFO**, so we keep a **stack of names**.
- The number of open parts at any moment is the **size of the stack**. So the depth is just the largest stack size we ever see.
- The first mistake is always at a **closing** tag, or at the end. An opening tag can never be a mistake by itself.

### Brute force

A slow but natural idea: a correct page always has somewhere an opening tag followed right away by its own closing tag, like `<ad> </ad>`. Delete such pairs again and again. If everything disappears, the page is correct. To find the **first** mistake, do this on longer and longer prefixes, and stop at the first prefix that keeps a closing tag that can never be deleted.

```text
<sec> <poem> </poem> <ad> </ad> </sec>
<sec> <ad> </ad> </sec>
<sec> </sec>
(empty)
```

It is correct, and it is how we check the fast answer on small tests. It also teaches something: a deleted pair is always an opening tag next to its own closing tag, which means the inner part closed **first**. The brute force discovers the LIFO order the slow way, by peeling the page from the inside out. A stack meets the same pairs in the same order, but while reading from the left, with no rescanning. But each deletion scans the list and builds a new one, and we repeat it for every prefix: roughly `O(m^3)` in the worst case. With `5 · 10^4` tags that is hopeless.

### Optimal

Read the tags once from left to right, with a stack of names and a variable `depth`:

- **opening tag** `<x>`: push `x`; set `depth = max(depth, size of stack)`.
- **closing tag** `</x>` at position `k`: if the stack is empty, or its top is not `x`, the answer is `BAD k`. Otherwise pop.
- **after the last tag**: if the stack is not empty, the answer is `BAD m+1`. Otherwise `OK depth`.

```python
def check_tags(tokens):
    st = []
    depth = 0
    for k, tok in enumerate(tokens):
        if tok[1] != "/":
            st.append(tok[1:-1])
            depth = max(depth, len(st))
        else:
            name = tok[2:-1]
            if not st or st[-1] != name:
                return f"BAD {k + 1}"
            st.pop()
    if st:
        return f"BAD {len(tokens) + 1}"
    return f"OK {depth}"
```

To read a tag, look at its second character: `/` means a closing tag. The name is the part between `<` (or `</`) and `>`. We push only the **name**, not the whole tag, so the top can be compared directly with the name of a closing tag.

Let's run the first sample by hand, from position 1. The stack is drawn bottom to top.

```text
k  tag       action                    stack          depth
1  <sec>     push sec                  sec            1
2  <poem>    push poem                 sec poem       2
3  </poem>   top is poem: pop          sec            2
4  <ad>      push ad                   sec ad         2
5  </ad>     top is ad: pop            sec            2
6  </sec>    top is sec: pop           (empty)        2
end          stack empty               OK 2
```

```text
k  tag       action                    stack          depth
1  <a>       push a                    a              1
2  <b>       push b                    a b            2
3  </a>      top is b, not a           BAD 3
```

And the second sample's first page, where the mistake is at the end:

```text
1 <quiz>  2 <q>  3 </q>  4 <q>  5 <b>  6 </b>  7 </q>
after tag 7 the stack is: quiz
not empty -> BAD 8
```

#### Three more pages, traced

```text
<i> <i> <i> </i> </i> </i>
stack sizes after each tag: 1 2 3 2 1 0      -> OK 3

</note>
tag 1 closes note, nothing is open           -> BAD 1

<ab> <a> </a> </ab> <a> </ab>
after tag 4 the stack is empty; tag 5 pushes a;
tag 6 closes ab, but a is on top             -> BAD 6
```

The first page uses one name three times, nested, and the depth counts all three. A closing `</i>` always closes the innermost `<i>`, because that is the one on top; the stack never needs to know which `<i>` is which. The second page fails on the very first tag. The third page is correct for four tags, then fails at tag 6. It also shows why whole names must be compared: `a` and `ab` start with the same letter.

#### Why the depth is the largest stack size

At any moment, the parts that are open are exactly the names on the stack: a part is pushed when it opens and popped when it closes. So "how many parts are open right now" is the stack size, and the deepest nesting is the largest size over the whole page. We only need to check it right after a push, because a pop never makes the stack bigger.

#### Why the first failing closing tag is the right answer

Before position `k`, every closing tag matched the newest open part, so the page up to `k - 1` could still be completed into a correct page. At position `k` the closing tag cannot fit: either nothing is open, or the newest open part has another name, and that part must close before any older one. No later tag can change what happened at `k`. So `k` is exactly the first place where the page goes wrong, and reading further would not change the answer.

> **Note:** This is the same check as for brackets of several kinds, with names in place of `(`, `[` and `{`. A stack does not care how many kinds there are: it compares the top with the closer, whatever they look like.

### Wrong turns worth seeing

**Forgetting the final check.** The loop handles every closing tag correctly, and then the program prints `OK` without looking at the stack. `<a> <b> </b>` becomes `OK 2`. **Lesson: "nothing went wrong while reading" is not the same as "everything was closed".**

**Counting per name.** "Keep a counter for each name; a closing tag needs its counter to be above 0." With `<poem> <ad> </poem> </ad>` the counters say both names are open when `</poem>` comes, so it passes. **Lesson: counts remember how many parts are open, not which one is the newest. Only a stack keeps the order.**

**Reading past the mistake.** "Report the mistake, but keep going and see if things fix themselves." Later tags may well empty the stack again, and a program that keeps reading may then print the wrong position or even `OK`. **Lesson: the first mistake decides the answer. Stop at it, just as the statement says.**

**`!=` or `==` on Java strings.** `st.peek() != name` compares two `String` **objects**. A name made by `substring` is a new object every time, so two equal names are still "different", and every closing tag looks wrong. **Lesson: in Java, compare text with `equals`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we compare the **whole** name, not just its first letter? Yes.
- Do we check for an **empty** stack before looking at the top? Yes.
- Do we report `k + 1` for a 0-based index `k`, so the position counts from 1? Yes.
- Do we check the stack **after** the loop, and print `BAD m+1` if it is not empty? Yes.
- Is the depth updated right after each **push**? Yes.

Reading is the same in every language: first `t`, then for each page `m` and `m` tokens. Since a tag never contains a space, the usual token reader works; we never need to read whole lines.

In C, names are at most 8 letters, so each tag fits in a 16-byte buffer, and `strcmp` compares names. In C++ `==` on `std::string` compares text, which is correct. In Java we use `equals`. In Python and JavaScript, `==` and `===` on strings compare text.

> **Note:** Building the answer as a string inside the function keeps `main` simple. Returning early with `BAD k` from inside the loop is the cleanest way to "stop at the first mistake": nothing after it can run by accident.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about the three ways a page can go wrong, and about which position each one reports.

## Testing / Reflection

Let's watch the code on the first sample: names go on the stack, each closing tag checks the top, and the crossing tags fail at position 3.

[[visual:magazine-tags-dry-run]]

### What is the time complexity?

Each tag is read once and causes at most one push or one pop. Comparing two names costs up to `L ≤ 8` steps. So one page costs `O(m · L)`, and the time complexity is `O(M · L)` in all, with `M ≤ 5 · 10^4` the total number of tags.

### What is the space complexity?

The stack can hold every opening tag, so `O(m · L)` for the names.

### Interesting observations

- The depth of a correct page is also the height of the stack at its tallest. A page shaped like `<a> <b> <c> … </c> </b> </a>` has depth `m / 2`.
- For a correct page, `m` is always even, and the first and last tags have the same name.
- If two pages are correct, putting one after the other gives a correct page, and its depth is the larger of the two depths. Putting one **inside** a pair `<x> … </x>` adds 1 to its depth.
- The stack at the moment of a `BAD i` answer is a useful message for the student: it lists, from the outside in, every part that was open when things went wrong.
- The answer `BAD m+1` is the only answer that does not point at a real tag. It means "the page ended too early".
- The same code checks HTML-like or XML-like text, where tags have names, which is why editors can underline the exact closing tag that is wrong.

### A quick sanity check on any output

Three facts let you check an answer by eye. `OK` is possible only if `m` is even. `BAD i` with `i ≤ m` must point at a **closing** tag, never at an opening one. And `OK d` must have `1 ≤ d ≤ m / 2`. If your output breaks one of these, look at how you read the tags and at the 0-based or 1-based position.

### Common mistakes

- No final check.
- Counting per name instead of a stack.
- `==` or `!=` on Java strings.
- Comparing only the first letter of the names.
- Printing a 0-based position, so every `BAD` answer is one too small.
- Counting the depth as the number of opening tags.
- Updating the depth after a pop instead of after a push, which can miss the deepest moment by one.
- Forgetting to clear the stack and the depth between pages: an open part from one page then leaks into the next one.

### How the tests catch each wrong idea

- The `left` tests cut the last closing tags off a correct page: a missing final check says `OK`.
- The `cross` tests add a crossing pair after a correct part: counts per name do not notice.
- Every sample has a closing tag that should match, so `!=` on Java strings fails at once.

### Edge cases our tests check

The smallest correct page, a lone opening tag, a wrong name, two parts side by side, a part left open, an extra closing tag in the middle, names that start the same (`a` and `ab`), a mistake after a correct part, crossing tags, a page that starts with a closing tag, the longest name of 8 letters, nesting `2.5 · 10^4` deep, and `5000` short pages.

### Interview follow-ups

- "Report the mistake as a sentence." There are three cases: `nothing is open`, `expected </x>` (the top), and `<x> is never closed` (the top at the end).
- "Allow self-closing tags like `<br/>`." They open and close at once: they change nothing on the stack, but they still count for the depth if you want.
- "Ignore unknown tags." Keep a set of allowed names and skip the others.
- "Report every mistake, not just the first." Then you must decide how to recover after a mistake, for example by popping until the matching name is found, which is what web browsers do with broken pages.
- "Print the name of the deepest part." Remember the top of the stack at the moment the depth grows.
- "Tags can have attributes, like `<pic size=2>`." Cut the name at the first space; the stack logic does not change.

**Reflection: the stack does not care what a "kind" looks like. One bracket shape, four shapes, or any number of named tags: the newest open thing must close first, and the stack keeps exactly that order.**
