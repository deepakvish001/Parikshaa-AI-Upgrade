## Problem

**Find the different people behind one phone and one address.**

```text
Input
1
{"records": [{"id": 31, "name": "Kamla Devi", "born": 1948}, {"id": 32, "name": "Ravi Singh", "born": 1974}, {"id": 40, "name": "kamla devi ", "born": 1948}, {"id": 41, "name": "Pinky", "born": 2009}]}

Output
{"ask": [], "people": [[31, 40], [32], [41]]}
```

Two records are Kamla Devi of 1948, and two more people live at the same address.

## Understand The Problem

- Phone and address are the same for all records here, so they prove nothing.
- A different year separates two people. A missing year separates nobody and joins nobody by itself.
- `ask` is a real result: a list for the front desk, not an error.

> **Note:** A wrong split costs one question at the next visit. A wrong join puts one patient's lens power on another's card. That is why the doubtful record is not guessed.

## Coming Up With The Solution

### Example 1: two Asha and a record without a year

Record 2 says Asha, 1980. Record 1 says Asha without a year, so for now it is hers. Then record 3 says Asha, 1981. Two people are known, and record 1 goes to `ask`.

**Why this example?** The answer for record 1 changes when a later record arrives, so it cannot be decided on the way.

### Brute force

For each record look through all others of the same name and collect their years. With 60 records that is 3,600 looks, and every record has to work out the same years again.

### Optimal

Walk once and put each id into a dict of name, then year. Afterwards visit each name: take out the ids without a year, and count the years that are left. None: they are one person. One: they join that person. More: they go to `ask`.

## Writing The Solution

Read the input, call `people_here`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Placing the records without a year while reading. The result then depends on the order of the sheet.

**First collect everything known about a name, then decide about the unknown.**
