## Problem

**Find how much of each input token is in the last token's vector after all the layers.**

```text
Input   Output
2       4
4 2     25.00000000 25.00000000 25.00000000 25.00000000
2 2     2
1 2     0.00000000 50.00000000 0.00000000 0.00000000 50.00000000
5 1
2
3
```

Two halves in the top layer become four quarters in the bottom one, so all four tokens are heard equally.

## Understand The Problem

- The shares add up to 100, whatever the layers are.
- A token with fewer places to listen to gives each of them more.
- A token inside the reach can still get nothing.

> **Note:** With 2 seats and gaps 1, 2, 4, 8 four layers hear 16 tokens. With gap 1 in all four they hear only 5.

## Coming Up With The Solution

### Example 1: six tokens, two layers

Layer 0 has 3 seats and gap 1, layer 1 has 2 seats and gap 3. From the top, token 5 gives 50 to tokens 5 and 2. In layer 0 token 5 splits over 5, 4, 3 and token 2 over 2, 1, 0. Each of the six gets 16.67 percent.

**Why this example?** A layer with near steps fills the holes that a layer with wide steps leaves.

### Brute force

Write each layer as an n by n table and multiply them. For 5000 tokens one product takes 125 billion multiplications, and one table is 200 MB.

### Optimal

Only the last row of that product is asked for. Start with 1 at the last token and go down from the top layer. Token `i` divides its share by the number of its places, `min(k, i // g + 1)`, and adds that part to each place. With arrays, one seat is one shifted sum, so all the work is `L * n * seats` additions.

## Writing The Solution

Read the input, call `who_is_heard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L * n * seats) and the extra space is O(n).

Common mistake: Going through layer 0 first. Away from the start of the text the order does not matter, so the error hides until some place falls before token 0.

**When only one output is asked for, carry one vector back and leave the tables unbuilt.**
