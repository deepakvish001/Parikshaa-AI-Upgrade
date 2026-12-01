## Problem

**Compare 2 firmware tags like `4.07.2` part by part from the left, as numbers. Leading zeros do not count, a missing part is 0, and a part can be up to 30 digits long (plus any number of leading zeros). Print `<`, `=` or `>` for each pair.**

```
Input:
3
4.07.2 4.7.10
1.0.0 1
10.1 9.99

Output:
<
=
>
```

In the first pair the parts are `4` and `4` (equal), `07` and `7` (equal, the zero does not count), then `2` and `10`: 2 is smaller, so `a` is older. In the second pair `1` has no second or third part, so they count as 0, and everything is equal. In the third pair the first parts `10` and `9` decide at once.

## Understand The Problem

You may have compared versions before, in a problem where every part had at most 9 digits. Then each part fits in an `int`, and you can read it with `x = x * 10 + digit` and compare numbers. **This problem takes that tool away.** A part can have 30 digits, which is about `10^30`, while the largest 64-bit integer is about `9.2 · 10^18`. And a part can have hundreds of thousands of leading zeros. So we must compare numbers **without turning them into numbers**.

Let's split the job into 2 smaller questions.

**Question 1: how do we walk the parts?** Go from the left, 1 part of `a` and 1 part of `b` at a time. If one tag has run out of parts, its part is 0. Stop at the first pair that differs; if no pair differs, the answer is `=`.

**Question 2: how do we compare 2 parts as numbers, using only their digits as text?** This is the heart of the problem, and it has a clean answer:

1. Remove the leading zeros. `000123` becomes `123`, and `0000` becomes the empty string, which stands for 0.
2. Now compare the **lengths**. A number written with more digits (and no leading zeros) is bigger. `1000` has 4 digits and `999` has 3, so `1000 > 999`.
3. If the lengths are equal, compare the strings **character by character**, like a dictionary. For 2 digit strings of the same length, dictionary order is exactly number order: the first position where they differ decides, and a bigger digit there means a bigger number.

Here is Sample 3, part by part:

| a | b | part | a's part | b's part | after removing zeros | result |
|---|---|---|---|---|---|---|
| `0` | `0.0.0.0` | 1 to 4 | `0`, then missing | `0`, `0`, `0`, `0` | all empty | `=` |
| `2.10` | `2.9` | 2 | `10` | `9` | 2 digits vs 1 digit | `>` |
| `7` | `7.0.1` | 3 | missing | `1` | empty vs `1` | `<` |
| `1.01` | `1.001` | 2 | `01` | `001` | `1` vs `1` | `=` |

> **Note:** Dictionary order on digit strings is number order **only when the 2 strings have the same length**. `"10" < "9"` as strings, because `'1' < '9'`. `"07" < "7"` as strings, because `'0' < '7'`. Both are wrong as numbers, and in both the lengths differ. Removing zeros first and comparing lengths second fixes both.

The shape of the solution:

```
read q -> for each pair: walk the parts of a and b -> strip zeros -> compare by length, then by digits -> print < = >
```

### Questions about the input

- How do I read a pair? **Token by token.** A tag has no spaces, and the 2 tags on a line are separated by 1 space. `cin >> a >> b` works, and so does a `StringTokenizer` in Java.
- What can a part look like? **1 or more digits.** It can be `0`, `00000`, `7`, `007`, or 30 significant digits after a long run of zeros.
- Can a tag start or end with a dot, or have `..`? **No.** Every part has at least 1 digit.
- How long can a tag be? **Up to almost the whole input: `8 · 10^5` characters.** One part can be a single `5` after `799980` zeros, or a tag can have 300000 parts of `0`.
- How many pairs? **Up to `10^5`.** With the size cap, the pairs with many characters are few.

### Questions about the output

- What do I print? **1 character per line: `<`, `=` or `>`**, from the point of view of `a`. `<` means `a` is older.
- When is it `=`? **When every pair of parts is equal as numbers**, counting missing parts as 0. Leading zeros and trailing `.0` parts never make a difference.
- How many lines? **Exactly `q`.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's try examples by hand, each chosen to break a different shortcut.

**Example 1:** Sample 1: `4.07.2 4.7.10` → `<`, `1.0.0 1` → `=`, `10.1 9.99` → `>`.

**Why this example?** It has a leading zero inside a tag (`07`), a pair where the decisive parts have different lengths (`2` against `10`), a pair that is equal only because missing parts are 0, and a pair decided at the very first part. A plain string comparison of the whole tags says `"4.07.2" < "4.7.10"` for the wrong reason (`'0' < '7'`), and `"10.1" < "9.99"`, which is simply wrong.

**Example 2:** `3.123456789012345678901234567890 3.123456789012345678901234567891` → `<`, and `000000000000000000000000000000000000009.1 9.000001` → `=`.

**Why this example?** The second parts have 30 digits each. `Long.parseLong` throws on them, and `stoll` throws `out_of_range` in C++. A `double` holds only about 16 significant digits, so it would call these 2 parts equal and print `=`. The second pair has 38 leading zeros in front of 9: it shows that the number of characters means nothing until the zeros are gone.

**Example 3:** `0 0.0.0.0` → `=`, `2.10 2.9` → `>`, `7 7.0.1` → `<`, `1.01 1.001` → `=`.

**Why this example?** Each line breaks one shortcut. `0` against `0.0.0.0`: "the longer tag is newer" says `<`. `2.10` against `2.9`: "compare parts as strings" says `<`. `7` against `7.0.1`: "stop when the shorter tag ends" says `=`. `1.01` against `1.001`: "compare parts as strings" says `>`, because `"01" > "001"`.

**Example 4:** `0001.000000000000000000000000000002 1.2` → `=`.

**Why this example?** The second part of `a` is 30 characters long, and the second part of `b` is 1 character. After removing zeros both are `2`. Comparing lengths **before** stripping the zeros would call `a` newer.

Let's do the second pair of Example 3 by hand from the start: `a = 2.10`, `b = 2.9`.

- Part 1: `2` and `2`. No zeros to strip. Same length (1), same digits. Equal, go on.
- Part 2: `10` and `9`. No zeros to strip. Lengths 2 and 1: the part of `a` has more digits, so it is bigger. Stop: the answer is `>`.

And the third pair: `a = 7`, `b = 7.0.1`.

- Part 1: `7` and `7`: equal.
- Part 2: `a` has no part 2, so it is the empty string (0). `b`'s part is `0`, which strips to the empty string. Equal.
- Part 3: `a` has no part 3: empty. `b`'s part is `1`. Lengths 0 and 1: `b` is bigger. Stop: `<`.

Observations:

- **A missing part and a part `0`, `00`, `000` all become the same empty string.** So "missing parts are 0" costs nothing extra: just use the empty string when a tag has run out.
- **After stripping zeros, length decides first.** Only on equal lengths do we look at the digits, and then dictionary order is number order.
- **We stop at the first difference.** Nothing after it matters, not even how many parts are left.
- **Never turn a part into a number.** Not `int`, not `long`, not `double`. The string is the number.

**A wrong turn first.** "Split on dots and compare each pair of parts as strings." It looks natural, and on the first pair of Sample 1 it even prints the right answer, `<`, but for the wrong reason: it stops at the second part because `"07" < "7"` as strings, while the true difference is at the third part. Then `2.10` against `2.9` arrives: `"10" < "9"` in dictionary order, so it prints `<`. **But this gives the wrong answer!** 10 is bigger than 9. **Lesson: dictionary order compares the first characters first, but for numbers the number of digits matters more than any single digit. Compare lengths first, and only for equal lengths compare characters.**

**A second wrong turn.** "Compare the common parts; if they are all equal, the tag with more parts is newer." On `1.0.0` against `1` it prints `<`. **But this gives the wrong answer!** The extra parts are 0, and 0 adds nothing. **Lesson: when the rule says "a missing part counts as 0", walk to the end of the longer tag and compare each extra part with 0. Only a non-zero extra part makes a tag newer.**

**A third wrong turn.** "Parts are numbers, so parse them with `Long.parseLong`." It works on every small test. Then a part with 20 digits comes in, and Java throws `NumberFormatException`; C++'s `stoll` throws `out_of_range`; `atoll` quietly returns garbage. **Lesson: read the constraints before you choose a type. 30 digits do not fit in 64 bits, so a part must stay a string.**

### Brute force

A simple correct idea: make the 2 parts the same length by putting zeros in front of the shorter one, then compare them as strings. With equal lengths, dictionary order is number order even with leading zeros, because both strings are padded to the same width:

```
for each part index k:
    x = part k of a, or "0" if missing
    y = part k of b, or "0" if missing
    while length(x) < length(y): x = "0" + x
    while length(y) < length(x): y = "0" + y
    if x < y: answer <, stop
    if x > y: answer >, stop
answer =
```

It is correct: padding with leading zeros does not change a number, and 2 digit strings of the same length compare like the numbers they write.

How slow is it? The line `x = "0" + x` builds a **new string** with 1 more character, and copies the whole of `x` into it. If one part has `8 · 10^5` leading zeros and the other part is `3`, the loop adds about `8 · 10^5` zeros to `3`, 1 at a time, and the copies add up to about `(8 · 10^5)^2 / 2 = 3.2 · 10^11` characters. Our C++ version of this brute force takes about 18 seconds on that test, against a 1 second limit. (Padding with `string(d, '0') + x` in 1 step would be linear, but it still builds a string as long as the zero run for nothing.)

Where is the waste? We **add** zeros to make lengths equal, when we could **remove** zeros and compare lengths directly. Removing zeros needs no new string at all: we just move a start index past them.

### Optimal

For each pair, walk both tags with an index each.

1. **Find the next part.** From the current index, scan to the next dot (or the end). That stretch is the part.
2. **Skip its leading zeros.** Move a start index forward while it points at `'0'` and is still inside the part. What is left is the part without zeros; it may be empty, which means 0.
3. **If a tag has no parts left,** its part is the empty string.
4. **Compare the 2 stripped parts:** if the lengths differ, the longer one is bigger. If the lengths are equal, compare character by character.
5. If they differ, print `<` or `>` and stop. Otherwise move on to the next part. If both tags run out, print `=`.

Let's walk Example 4, `0001.000000000000000000000000000002` against `1.2`:

| part | a's part | stripped | b's part | stripped | compare |
|---|---|---|---|---|---|
| 1 | `0001` | `1` | `1` | `1` | equal |
| 2 | 30 characters, ending in `2` | `2` | `2` | `2` | equal |
| 3 | missing | empty | missing | empty | both tags ended |

Both tags end with all parts equal: `=`.

And Example 2, pair 1: part 1 is `3` against `3`. Part 2: both stripped parts have 30 digits, so the lengths are equal, and we compare characters. The first 29 characters match, and at the 30th, `'0' < '1'`. So `a` is older: `<`. We never built a number. We compared 30 characters, which is as cheap as comparing 2 integers would have been.

Now Sample 1's first pair, `4.07.2` against `4.7.10`, with the 2 indexes `ia` and `ib` that the code moves. `a` has 6 characters (indexes 0 to 5) and `b` has 6 too.

| step | ia before | a's part | stripped | ib before | b's part | stripped | ia, ib after | compare |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | `4` | `4` | 0 | `4` | `4` | 2, 2 | equal |
| 2 | 2 | `07` | `7` | 2 | `7` | `7` | 5, 4 | equal |
| 3 | 5 | `2` | `2` | 4 | `10` | `10` | 7, 7 | lengths 1 and 2: `<` |

Notice that the 2 indexes move at different speeds: `a`'s second part `07` is 1 character longer than `b`'s `7`, so after step 2 `ia` is 5 and `ib` is 4. That is why each tag needs its own index; the parts line up by their number (first, second, third), not by their position in the text.

**C++.**

```cpp
// The part of v that starts at index i: returns its digits without leading zeros ("" means 0),
// and moves i past the part and its dot.
string nextPart(const string &v, size_t &i) {
    size_t j = i;
    while (j < v.size() && v[j] != '.') j++;
    size_t s = i;
    while (s < j && v[s] == '0') s++;   // skip the leading zeros
    string part = v.substr(s, j - s);
    i = j + 1;
    return part;
}

// for each pair (a, b):
size_t ia = 0, ib = 0;
char verdict = '=';
while (ia < a.size() || ib < b.size()) {
    string x = ia < a.size() ? nextPart(a, ia) : "";   // a missing part is 0
    string y = ib < b.size() ? nextPart(b, ib) : "";
    if (x != y) {
        if (x.size() != y.size()) verdict = x.size() < y.size() ? '<' : '>';
        else verdict = x < y ? '<' : '>';
        break;
    }
}
```

`substr(s, j - s)` copies only the part **after** its zeros, which is at most 30 characters. The long runs of zeros are skipped by moving `s`, not copied. `x < y` on 2 `std::string`s of the same length is dictionary order, which is what we want here. Setting `i = j + 1` jumps past the dot; at the last part, `i` becomes `v.size() + 1`, which also ends the loop for that tag.

**Java.**

```java
static int pos;   // index into the version being read

// The part that starts at pos, without its leading zeros ("" means 0); moves pos past its dot.
static String nextPart(String v) {
    int j = pos;
    while (j < v.length() && v.charAt(j) != '.') j++;
    int s = pos;
    while (s < j && v.charAt(s) == '0') s++;   // skip the leading zeros
    String part = v.substring(s, j);
    pos = j + 1;
    return part;
}

// for each pair (a, b):
int ia = 0, ib = 0;
char verdict = '=';
while (ia < a.length() || ib < b.length()) {
    String x = "", y = "";   // a missing part is 0
    if (ia < a.length()) { pos = ia; x = nextPart(a); ia = pos; }
    if (ib < b.length()) { pos = ib; y = nextPart(b); ib = pos; }
    if (!x.equals(y)) {
        if (x.length() != y.length()) verdict = x.length() < y.length() ? '<' : '>';
        else verdict = x.compareTo(y) < 0 ? '<' : '>';
        break;
    }
}
```

In Java, compare strings with `equals` and `compareTo`, never with `==`, which compares the objects, not their text. `compareTo` returns a negative number, 0 or a positive number, and for 2 digit strings of the same length its sign is the sign of the number comparison. Java has no reference parameters, so the index lives in a small static field `pos` that `nextPart` moves forward.

**What about `split`?** Splitting each tag on `"."` and then stripping each part is fine for speed, because splitting is linear. It does build a list of all parts, which for a tag of 300000 zero parts is a big list, but still linear. The Python and JavaScript references use `split` because it reads clearly there. In Java, remember that `split` takes a regular expression, so a dot must be written `"\\."`; `split(".")` splits on every character and returns an empty array.

**Why is it correct?** For each part index, the stripped strings are the shortest decimal forms of the 2 numbers (with 0 written as the empty string). Two such forms are equal exactly when the numbers are equal. If their lengths differ, the longer one has a non-zero digit at a higher power of 10, so it is the bigger number. If their lengths are equal, the first differing digit is at the highest power of 10 where they differ, and the bigger digit there makes the bigger number, which is exactly dictionary order. The tag comparison is decided by the first part where the numbers differ, which is the first part where we stop.

## Writing The Solution

Sanity checks before you submit:

- Do you strip leading zeros **before** comparing lengths?
- Does a part of only zeros, like `000`, become the empty string, the same as a missing part?
- When one tag runs out of parts, do you keep going with the empty string for it, until the other tag also ends?
- With equal lengths, do you compare characters in dictionary order?
- Do you avoid `int`, `long`, `double` and `parseLong` for the parts?
- Are long zero runs skipped by moving an index, not by building new strings?
- In Java, do you compare strings with `equals` and `compareTo`, and split on `"\\."` if you split?

**About the end of the loop.** After the last part of a tag, the index jumps to 1 past the end (there is no dot to skip, but `j + 1` is used anyway). The test `ia < a.size()` is then false, so every later part of that tag is the empty string. The loop ends only when both tags are used up. If you write the condition with `&&` instead of `||`, the loop stops when the shorter tag ends, and `7` against `7.0.1` comes out as `=`.

**About the output.** Up to `10^5` lines of 1 character each. Collect them in 1 string and print it once.

**About the size of a part.** After stripping, a part has at most 30 characters, so each comparison is tiny. All the real work is scanning the characters of the tags once, which is linear in the input.

**Test it against the brute force.** Generate random tags with small parts, sometimes with 1 to 3 leading zeros, sometimes with `.0` parts added at the end, and sometimes with 1 part changed by 1. Compare against a simple checker that turns each stripped part into an exact integer (Python integers have no limit) and compares the lists; our `brute.py` does exactly that. This finds the string-compare bug, the longer-is-newer bug and any slip with empty parts in seconds. For the 30-digit parts, add tags whose parts are 25 to 30 digits long, so a solution with `long` fails right away.

[[code-tabs]]

The C++, Java and Python versions walk the parts in the same order and stop at the same place. The C version keeps each part as a start index and a length in the tag, and compares 2 parts with `memcmp` once their lengths match, so it never copies a part at all. The JavaScript version splits on `"."` and strips zeros with a regular expression `/^0+/`. Every version compares parts as strings, so no version ever needs a big number type.

## Testing / Reflection

Let's run the Python code on Sample 1 and watch each pair of parts after the zeros are removed, and each answer.

[[visual:firmware-tag-dry-run]]

In the first pair the parts become `4` and `4`, then `7` and `7`, then `2` and `10`, which differ: `<`. In the second pair every part is equal once the missing parts become empty strings: `=`. In the third pair `10` and `9` differ at the first part: `>`.

**Time complexity:** O(L), where L is the total number of characters in the input. Each character of each tag is looked at a constant number of times: once while finding the dot, once while skipping zeros, and at most once while comparing. The brute force that pads 1 zero at a time is O(L^2) in the worst case: about `3 · 10^11` copied characters for 1 part with `8 · 10^5` zeros.

**Space complexity:** O(L) for reading a tag. Each stripped part is at most 30 characters.

Interesting observations:

- **A number does not have to become a number to be compared.** Its digits, stripped of leading zeros, carry everything: first the length, then the digits.
- **The empty string is a fine name for 0.** It makes "missing part" and "part 0" the same thing with no special case.
- **Shortcuts fail on the edges.** Plain string order fails on `10` against `9`, "longer is newer" fails on `1.0.0` against `1`, and integer parsing fails on 30 digits. Each one passes most random tests.
- **Remove, do not add.** Stripping zeros moves an index; padding zeros builds strings. Both give the right answer, but only one is linear.
- **This is exactly how big-number libraries compare.** A big integer is stored as a list of digits (or digit blocks), and comparison checks the length first, then the digits from the top.

How we tested it:

- The checker with exact integers checked every small test.
- Parts like `10` against `9`, `100` against `99` and `2.10` against `2.9` catch plain string comparison.
- Tags like `1.0` against `1.0.0.0`, and a tag of 300000 zero parts against `0`, catch "the longer tag is newer".
- Parts of 20 to 30 digits, and `2^63` and `2^64 + 1` as text, catch parsing a part into a 64-bit integer.
- Parts with 30 characters that strip to 1 digit catch comparing lengths before stripping.
- A part with `8 · 10^5` leading zeros against a 1-digit part catches padding 1 zero at a time.
- `10^5` pairs of 1-digit tags check the speed of reading and printing.

Common mistakes:

- Comparing parts, or whole tags, as plain strings.
- Comparing lengths before removing the leading zeros.
- Treating a longer tag as newer when the extra parts are 0.
- Stopping when the shorter tag ends.
- Parsing parts with `int`, `long`, `double`, `parseLong` or `stoll`.
- Padding with zeros 1 at a time, or building new strings for every zero.
- Writing `split(".")` in Java.

Related problems in this chapter: `meter-reading-parser` (read a number from text with care at the limits), `ration-card-number-check` (decide whether text is a valid 32-bit integer) and `ledger-line-number-sum` (find the integer tokens of a line and add them).

Interview follow-ups:

- **What if parts can also have letters, like `1.2.0-beta`?** Then you need a rule for the letters, such as "a release without a suffix is newer than one with a suffix". Split each part into its number and its suffix, compare the numbers as here, and then the suffixes by the agreed rule.
- **How would you sort a list of tags?** Use this comparison as the comparator of a sort. Each comparison is O(length), so sorting `m` tags costs O(m log m) comparisons.
- **What if you compare the same tags many times?** Normalise each tag once: strip zeros from every part and drop the trailing empty parts. Then 2 normalised tags are equal exactly when their part lists are equal, which makes them easy to put in a hash map.
- **What if the parts can be negative?** A part with a `-` sign is smaller than any part without one; between 2 negative parts the comparison is reversed. Handle the sign first, then use the same length-then-digits rule.
- **Can you do it without any extra strings?** Yes, as in the C version: keep each part as a start index and a length in the tag, and compare characters in place.

**Revision card:** for each part, strip leading zeros (0 and missing become `""`); more digits means bigger; same length compares as strings; stop at the first difference; O(L).

**To compare numbers too big for any type, strip the leading zeros, then compare the length first and the digits second.**
