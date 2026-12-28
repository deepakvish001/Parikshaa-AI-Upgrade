## Problem

**Replace every e-mail and every phone in a line by a mark, by exact rules on maximal runs, and count both kinds.**

```text
Input                                        Output
1                                            Room to let near Lal Bagh call <PHONE>
2                                            Write to <EMAIL> for details
Room to let near Lal Bagh call 9845012345    1 1
Write to rent.desk@citypost.in for details
```

9845012345 is one run of 10 digits starting with 9, so it is a phone; rent.desk@citypost.in has one @ and two clean pieces after it, so it is an e-mail.

## Understand The Problem

- A run is maximal: it cannot be made longer on either side.
- Dots at the end of an address run belong to the sentence, not to the address.
- E-mails are masked first, so their digits never count as a phone.

> **Note:** Real data pipelines mask such details because language models can repeat rare strings they saw in training word for word. The rules are kept simple and exact so the same page is always cleaned the same way.

## Coming Up With The Solution

### Example 1: a line from the matrimonial page

"Contact 98450123456 or +918045671234 or meera@post.in." The first run has 11 digits: not a phone. The second is + and 12 digits from 91 with third digit 8: a phone. The address run ends with a dot, which is taken off; meera@post.in is an e-mail. Result: one e-mail, one phone.

**Why this example?** It has one near miss of each kind next to the real ones.

### Brute force

Walk the characters, build each run, and check it by hand. This is already linear in the length of the line, and fast enough.

### Optimal

The same two passes with regular expressions: a pattern for maximal address runs and a pattern for an optional plus and a maximal digit run. The replace functions apply the rules and count.

## Writing The Solution

Read the input, call `mask_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length of the line) and the extra space is O(length of the line).

Common mistake: Searching for ten digits anywhere. Inside 98765432108765432109 that finds two phones, but it is one run of 20 digits and not a phone at all.

**Cut the text into maximal runs first, then judge each whole run.**
