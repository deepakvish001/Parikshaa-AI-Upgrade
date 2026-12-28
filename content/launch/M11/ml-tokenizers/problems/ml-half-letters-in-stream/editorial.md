## Problem

**After each token return exactly the letters that are certain, and one sign for every byte that is surely broken.**

```text
Input              Output
1                  2 67 104
4                  0
4 67 104 224 164   1 2330
0                  2 2366 33
2 154 224          0
3 164 190 33
```

224 and 164 can still become a Hindi letter, so they wait. When 154 comes the letter 2330 is whole, and 224 starts the next wait.

## Understand The Problem

- A token is not a letter: it can hold many letters, a part of one, or nothing.
- Being certain matters both ways: a broken byte is shown at once too.
- `close()` turns each held byte into one sign.

> **Note:** Every chat window that types out a reply does this. Without the hold, Hindi text shows broken signs that never go away.

## Coming Up With The Solution

### Example 1: a letter that never came

The tokens are `226 130` and `65`. After the first, both bytes are held, because `226 130` begins many letters. The byte 65 is not between 128 and 191. So both held bytes give a sign, and 65 is looked at again: it is `A`. The second call returns three letters.

**Why this example?** It shows that the breaking byte is not lost, and that two held bytes give two signs.

### Brute force

Read the whole stream again after every token and return only the new end. With 60,000 tokens that is billions of steps, and the reply gets slower as it grows.

### Optimal

Everything before the held bytes is decided, so remember only them, at most three. A new byte does one of three things: it fits and finishes the letter, it fits and waits too, or it does not fit. In the last case empty the hold into signs and treat the byte as a first byte. The range of the second byte depends on the first, so check it at once and not at the end of the letter.

## Writing The Solution

Make one `LetterWindow`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B) and the extra space is O(1).

Common mistake: Checking only the length. After 224 the byte 130 can never be right, so both must be shown now and not one byte later.

**Hold a byte only while some whole letter could still begin with it.**
