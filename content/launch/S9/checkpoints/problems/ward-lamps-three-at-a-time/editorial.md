## Problem

**Count the stretches whose wrong lamps can all be fixed by presses that stay inside the stretch.**

```text
Input   Output
5       6
00000
11100
```

Only beds 1, 2, 3 are wrong. A stretch holding all three of them works, and so does any stretch with none. That gives 6.

## Understand The Problem

- A wrong lamp is one where `s` and `t` differ.
- One press changes one lamp of each of the colours `i mod 3`.
- Stretches of 1 or 2 beds allow no press.

> **Note:** Because each press flips all three colour parities together, the three parities of a fixable stretch must be equal. This is also enough: press from the left, and the two lamps left over are then forced to be correct.

## Coming Up With The Solution

### Example 1: three odd counts

Take 7 beds with wrong lamps at beds 1, 4 and 7. All three are of the same colour, so that colour is odd and the others even: not fixable. With wrong lamps at beds 1, 2 and 6 instead, every colour is odd, and pressing beds 1 to 3, then 3 to 5, then 4 to 6 fixes it.

**Why this example?** All three counts odd is fine, and it is easy to forget.

### Brute force

From every left end, extend to the right and press greedily. That is about 20 billion steps for 200000 beds.

### Optimal

Keep a 3-bit state: the parity of wrong lamps of each colour in the prefix. The parities of a stretch are the XOR of two states. They are all equal when the XOR is `000` or `111`. So treat a state and its complement as one key, and count pairs of equal keys, including the empty prefix. There are only 4 keys.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ward-lamps-three-at-a-time-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: keeping the total in 32 bits, or asking for all three counts to be even.

**Find what a move can never change, then count prefixes that agree on it.**
