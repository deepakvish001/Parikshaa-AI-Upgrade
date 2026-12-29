## Problem

**Model one copy of a book that knows who has it and how often it went out.**

```text
Input          Output
7              lent
add c1 godan   asha
lend c1 asha   asha
holder c1      -
back c1        lent
holder c1      2
lend c1 ravi
times c1
```

Asha gets the copy and `back` returns her name. After that the holder is `-`, and Ravi's loan makes the count 2.

## Understand The Problem

- `title` never changes. `holder` and the count change, and only `lend` and `giveBack` change them.
- A refused `lend` changes nothing at all: no new holder and no count.
- Two copies with one title are equal in name, but they are two objects.

> **Note:** State that belongs to one thing lives in that one object.

## Coming Up With The Solution

### Example 1: a hostel with two identical irons

Iron 1 goes to Kabir, iron 2 to Neha. Kabir asks for iron 1 again and is refused. Neha brings iron 2 back. Now iron 1 is with Kabir and iron 2 is free; both went out once.

**Why this example?** The irons look the same, and still each has its own story.

### Brute force

Keep one table from title to reader in the program. With one copy for each title it is right. With the second copy the table has room for only one reader, and nobody can say which copy came back.

### Optimal

The constructor gives each object its own title, holder and count. `lend` checks first and then changes both fields together; `giveBack` saves the old name, empties the place and returns the name. The program can hold as many copies as it likes and never needs to know the rule.

```text
   the program ---------> Book    (one object for each copy)
   sticker -> copy  0..*  - title
                          - holder    a reader, or "-" on the shelf
                          - lent      how often it really went out
                          + lend(reader)  -> true / false
                          + giveBack()    -> the reader who had it
                          + holder(), timesLent(), title()
```

## Writing The Solution

Make one `Book`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1) for a copy.

Common mistake: Keeping the changing data on the class: a `static` field, or a dictionary written in the class body. One object works fine, and the second one shows the first one's reader.

**Ask of every field: does it belong to all, or to this one?**
