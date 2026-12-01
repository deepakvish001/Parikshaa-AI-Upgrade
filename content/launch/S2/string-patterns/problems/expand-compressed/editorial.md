## Problem

**Each line is a code of pairs: a small letter and a number of 1 or 2 digits. Print every letter as many times as its number says. Write the function `expandWord(s)`.**

```text
Input        Output
2            rrrggb
r3g2b1       kkkkkkkkkkkk
k12
```

`r3g2b1` has three pairs: `r` 3 times, `g` 2 times, `b` 1 time, so `rrrggb`. In `k12` the number is twelve, so the answer is twelve letters `k`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When a string mixes letters and numbers, ask how long a number can be. One digit or many changes the whole loop.

Let's break the statement into its **key parts**:

- We get `t` **codes**, one per line. Each code is a single word with no spaces.
- A code is a list of **pairs**. A pair is **one letter**, then **its number**.
- A number is from **1 to 99**, so it has **1 or 2 digits**. It never starts with `0`.
- For each pair we write the letter **number times**, and we keep the pairs **in order**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string expandWord(const string& s) {
    // walk the code pair by pair,
    // read each number, and add its letter that many times
}
```

We don't know the body yet. But we know what goes in (one code), what comes out (a longer string of letters), and that the hard part is reading a number that can have two digits.

### Questions about the code

- Can a code be empty? **No**. It has at least one pair.
- Can a number have two digits? **Yes**, `10` to `99`.
- Can a number be `0`? **No**. Every number is at least `1`.
- Can two pairs in a row have the same letter? **Yes**, like `z9z9`.

### Questions about the output

- How long can one bead string be? **At most 2000 letters.**
- Is there always at least one letter? **Yes**, since every number is at least `1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
r3g2b1   ->  rrrggb
```

**Why this example?** The simplest case: three pairs, each number one digit. It shows the order of the pairs.

```text
k12      ->  kkkkkkkkkkkk
```

**Why this example?** A two-digit number. A solution that reads only one digit prints one `k` and then gets lost on the `2`.

```text
p10o1    ->  ppppppppppo
```

**Why this example?** The number `10` ends in `0`, and a one-digit pair comes last. Both are places where small slips show.

We will hand run `p10o1`. It has a two-digit number, a `0` inside it, and a last pair, so every rule appears in five characters.

Some observations:

- A pair always **starts with a letter**. After the letter come **only digits** until the next letter or the end.
- So the digits of one pair are a **run of digits**, the same idea as a run of equal letters from the lesson: one index at the start, another that moves while the run goes on.
- Reading digits left to right, each new digit makes the number **ten times bigger plus the digit**: `1`, then `1 × 10 + 0 = 10`.

### Brute force

The first idea: let the language cut the code into pairs for us. In Python a regular expression `([a-z])([0-9]+)` finds every letter with all its digits.

```python
pairs = re.findall(r"([a-z])([0-9]+)", s)
return "".join(ch * int(num) for ch, num in pairs)
```

This is correct. But it hides the one real idea of the problem, reading a number of more than one digit, inside a library call. In C++ or Java you must write that part yourself anyway. So let's write it.

### Optimal

Keep `i` at the **letter** of the current pair. Move `j` from `i + 1` while `s[j]` is a digit, and build the number as you go: `num = num * 10 + (s[j] − '0')`. When `j` stops, the digits are over. Add the letter `num` times, and the next pair starts **at `j`**, so set `i = j`.

```python
def expand_word(s):
    r = ""
    n = len(s)
    i = 0
    while i < n:
        ch = s[i]
        j = i + 1
        num = 0
        while j < n and "0" <= s[j] <= "9":
            num = num * 10 + (ord(s[j]) - ord("0"))
            j += 1
        r += ch * num
        i = j
    return r
```

`s[j] − '0'` is the trick from the characters chapter: the digit `'7'` minus `'0'` is the number `7`.

Let's run it by hand on `p10o1`, starting from index 0:

- `i = 0`: `ch = 'p'`, `j = 1`, `num = 0`.
- `j = 1`: `'1'` is a digit. `num = 0 × 10 + 1 = 1`.
- `j = 2`: `'0'` is a digit. `num = 1 × 10 + 0 = 10`.
- `j = 3`: `'o'` is not a digit. Stop. Add `p` 10 times. `i = 3`.
- `i = 3`: `ch = 'o'`, `j = 4`: `'1'`, `num = 1`. `j = 5 = n`: stop, because `j < n` is false. Add one `o`. `i = 5`.
- `i = 5 = n`: the loop ends. Return `ppppppppppo`.

> **Note:** The inner loop checks `j < n` **before** it reads `s[j]`. For the last pair, `j` reaches the end of the string, and the check stops it before it reads past the end.

A wrong turn worth seeing: "a pair is always two characters, a letter and a digit, so jump `i` by 2". On `k12` it reads `k` with `1`, then takes `2` as a letter. **Lesson: when a part can have more than one character, let an index walk over it instead of guessing its width.**

Another wrong turn: "add the letter when the next letter arrives". It feels natural, because only then do you know the number is complete. But the last pair has no next letter. Unless you add one more step after the loop, the last pair is lost, and `k12` prints an empty line.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `num` start from `0` for **every** pair, inside the outer loop?
- Is the number built as `num * 10 + digit`, not `num + digit`?
- Does the inner loop check `j < n` first?
- Does `i` jump to `j`, so the next pair starts at its letter?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, pair by pair: the letter, the number that `j` reads, and the bead string growing.

[[visual:expand-compressed-dry-run]]

### What is the time complexity?

`i` and `j` together read each character of the code once, and we write each letter of the answer once. So one code costs `O(code length + output length)`, and the time complexity over all codes is `O(total input + total output)`.

### What is the space complexity?

`O(output length)` for the bead string we return. Nothing else grows.

### Interesting observations

- This is the **reverse** of compression from the lesson. There, `j` walked over equal letters to **count** them; here `j` walks over digits to **read** a count.
- `num = num * 10 + digit` is how every number is read from text, in every language. `stoi` and `Integer.parseInt` do exactly this inside.
- The output can be much longer than the input: `m99` is 3 characters and gives 99.

### Common mistakes

- Reading only one digit after each letter.
- `num + digit` instead of `num * 10 + digit`.
- Writing a pair only when the next letter comes, and losing the last pair.
- Forgetting to reset `num` to `0` for each new pair.

### Edge cases our tests check

One pair with the number `1`, the biggest number `99`, numbers that end in `0`, a two-digit number in the last pair, the same letter in pairs next to each other, all 26 letters, and codes whose bead string has exactly 2000 letters.

### Interview follow-ups

- "Numbers can be as big as `10^9`." Then the expanded word is far too long to build. Walk the pairs and subtract, as in `decode-run-pairs`.
- "Check that a code is valid." Each pair must start with a letter and have at least one digit, and the first digit must not be `0`.

**Reflection links a new idea to an old one: the digits of a pair are just a run, and the two-index walk from compression reads them, with `num * 10 + digit` turning text into a number.**
