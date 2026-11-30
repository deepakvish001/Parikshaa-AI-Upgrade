## Problem

**Mrs. Fernandes, the class teacher of 6-B at Gyan Deep Public School, writes every new student in the attendance register. The register lists the surname first, then a comma, then the first name. The ID card shows the full name the normal way. Given a first name and a surname, print both lines.**

```text
Input:  Kabir Malhotra
Output: Malhotra, Kabir
        Kabir Malhotra
```

The same 2 words appear on both lines. Only their order and the punctuation change.

## Understand The Problem

This looks as easy as the first problem of the chapter. It is not. Here the trap is not a missing character but a **swapped variable**.

> **Note:** When a program has 2 variables of the same kind, like 2 names, the computer cannot tell which one you meant. It does exactly what you wrote. If you write them in the wrong order, it prints them in the wrong order, with no error.

**Input.** One line with 2 words separated by one space. The starter has already read them into 2 variables: `first` (the first name) and `surname`.

- Can a word be empty? **No.** Each has 1 to 15 letters.
- Can it have spaces or digits? **No.** Only English letters, `a` to `z` and `A` to `Z`.
- Can the 2 words be the same, like `Ram Ram`? **Yes.** Then both orders look the same, but the program must still be right.
- Do we change the case, like `kabir` to `Kabir`? **No.** Print each word exactly as typed.

**Output.** Exactly 2 lines.

1. Line 1 (the register): the surname, then a comma `,` right after it, then **one** space, then the first name.
2. Line 2 (the ID card): the first name, then one space, then the surname. No comma here.

**Process.** We only arrange the 2 variables. But we must arrange them in 2 different orders, and that is where the mistake hides.

A rough plan:

```text
READ first, surname      (already done by the starter)
PRINT surname + ", " + first
PRINT first + " " + surname
```

## Coming Up With The Solution

Let us try some inputs by hand. Say each output out loud before you look.

**Example 1:** `Kabir Malhotra` → `Malhotra, Kabir` and `Kabir Malhotra`

Why this example? It is the sample. The 2 names are very different, so a swap is easy to see.

**Example 2:** `A B` → `B, A` and `A B`

Why this example? It is the smallest input: each name has just 1 letter. It shows that the comma goes after the surname even when the surname is a single letter.

**Example 3:** `Ram Ram` → `Ram, Ram` and `Ram Ram`

Why this example? Both words are the same. A program with the order swapped still passes this test. So this test alone can never catch the swap. That is why the judge uses many tests with different names.

**Example 4:** `Lakshminarayana Iyer` → `Iyer, Lakshminarayana` and `Lakshminarayana Iyer`

Why this example? The first name has 15 letters, the maximum. In C, a char array that is too small would cut it.

We will follow Example 1 in the dry run, since it is the sample you can see.

**Observations.**

- Each output line uses both variables exactly once.
- Line 1 has 2 more characters than the 2 names together (the comma and the space). Line 2 has 1 more (the space).
- The fixed text is tiny: `, ` on line 1 and ` ` on line 2. Everything else comes from the variables.

### Brute force

A very literal way is to build the output one character at a time. Add each letter of the surname, then `,`, then a space, then each letter of the first name, then a newline. Do the same for line 2 in the other order.

```text
out ← empty
FOR each letter c in surname: add c to out
add ", " to out
FOR each letter c in first: add c to out
add newline to out
FOR each letter c in first: add c to out
add " " to out
FOR each letter c in surname: add c to out
add newline to out
PRINT out
```

It is correct, but it has 4 loops for a job that needs none. More lines mean more places to swap something by mistake.

### Optimal

Each line is just 3 pieces in a row. Join them and print. Name each line after what it is, so the order is easy to check: `register` for line 1 and `full` for line 2.

```text
register ← surname + ", " + first
full ← first + " " + surname
PRINT register
PRINT full
```

**A wrong turn.** Many beginners write line 1 as `first + ", " + surname`. Their eyes read "first name, surname" because that is how we usually say names. The program prints `Kabir, Malhotra`. It compiles, it runs, and the judge says Wrong Answer. **Lesson: read the variable names in your code slowly, one by one, and compare them with the output format.**

**Another wrong turn.** Some people drop the comma and print `Malhotra Kabir`. The order is right, but the register format needs `,` right after the surname.

> **Note:** A good habit for this kind of bug: before you submit, point at each variable in your print line and say what it holds. "Surname, comma, space, first name." If what you say does not match the format, fix it.

## Writing The Solution

The code is short. The checklist matters more:

- Does line 1 start with `surname`, not `first`?
- Is the comma right after the surname, with exactly one space after it?
- Does line 2 start with `first`, with one space and no comma?
- Did I print exactly 2 lines and nothing else, like `Enter name`?
- In C, are both char arrays big enough for 15 letters and the end marker? (32 is safe.)
- In C++, did I avoid the name `register` for a variable? It is a reserved word there, so the C++ code uses `reg`.

[[code-tabs]]

> **Note:** In C, `printf("%s, %s\n", surname, first)` fills the `%s` slots from left to right. The first `%s` gets the first value after the text. Swapping the 2 values swaps the names in the output.

## Testing / Reflection

Let us dry-run the code on the sample `Kabir Malhotra`.

[[visual:register-dry-run]]

| Step | first | surname | new value | printed |
|---|---|---|---|---|
| read | `Kabir` | `Malhotra` | – | – |
| register | `Kabir` | `Malhotra` | `Malhotra, Kabir` | – |
| full | `Kabir` | `Malhotra` | `Kabir Malhotra` | – |
| print | `Kabir` | `Malhotra` | – | `Malhotra, Kabir` then `Kabir Malhotra` |

**What is the time complexity?** O(L), where L is the total number of letters (at most 30). We print each letter twice, which is still O(L).

**What is the space complexity?** O(L) for the 2 joined lines. If you print the pieces directly, you need no extra space.

**Interesting observations.**

- A test where both names are the same cannot catch a swap. Good tests use different values for different variables.
- The program does not know what "surname" means. The variable name helps only you, the reader. That is why good names matter.
- The same 2 words can make many outputs. The format decides which one is right.

**Common mistakes.**

- Swapping `first` and `surname` on line 1.
- Missing comma, or a space before the comma (`Malhotra , Kabir`).
- Putting a comma on line 2 as well.
- Printing both on one line.
- Changing the case of a name.

**Related problems.** Go back to `exam-hall-ticket` to compare with a fixed-order layout, then try `price-tag-rupees`, where the trap is punctuation around a number.

**Interview follow-up.** What if the input also had a middle name, and the register needed `Malhotra, Kabir Singh`? You would read a third variable and place it after the first name. The skill is the same: decide the order of the pieces first, then write it.

> **Note:** Write "wrong order of variables" in your mistake diary. It will come back in later chapters, for example when you swap 2 numbers or pass values to a function in the wrong order.

**Same variables, different order: the format decides, so read your print line one variable at a time.**
