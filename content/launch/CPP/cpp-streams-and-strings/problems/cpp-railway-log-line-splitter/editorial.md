## Problem

**How do you take one line apart into two text fields and a list of numbers?**

```text
Input                Output
2                    12951|Surat|3|12
12951,Surat,5 0 7    22436|Kanpur|2|7
22436,Kanpur,-3 10   all 19
```

The first line gives train `12951`, station `Surat` and the delays `5`, `0` and `7`, so count `3` and total `12`. The second gives `-3` and `10`, total `7`. All together `19`.

## Understand The Problem

- Commas separate the fields; spaces separate only the delays.
- A zero is a delay and is counted; an empty field has none.

> **Note:** a comma and a space mean different things here.

## Coming Up With The Solution

### Example 1: a station with two words

Put `12345,New Town,6  -2` in a stream. `getline` up to the comma gives `12345`. The next one gives `New Town`, space and all. What is left is `6  -2`. `>>` reads `6`, then skips both spaces and reads `-2`, then fails because nothing is left. So count is `2` and total `4`.

**Why this example?** the loop ends exactly when a read fails, so no extra value is counted.

### Brute force

Look for the two commas yourself, cut the line there, and walk the third part character by character to build the numbers. It is correct but long, and the minus sign and repeated spaces are easy to get wrong.

### Optimal

A `stringstream` reads a string the way `cin` reads the keyboard. `getline` with `,` as the third argument takes one field. After two such calls only the delays remain, and `while (ss >> x)` reads them, skipping any number of spaces and stopping when nothing is left.

## Writing The Solution

Read the input, call `parseLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(length of one line).

Common mistake: writing `while (!ss.eof())` and reading inside. The end is noticed only after a read fails, so an empty field counts as one delay.

**Loop on the read itself, not on the end of the stream.**
