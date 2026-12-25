## Problem

**Count the clips in which every layer is on for an even number of minutes.**

```text
Input   Output
5 2     6
2 5
4 5
```

With layers on minutes 2 to 5 and 4 to 5, the six clips listed give each layer an even count, such as 4 and 2 in minutes 2 to 5.

## Understand The Problem

- A layer is one bit of information: the parity of its lit minutes so far.
- A clip is restful when this whole bit picture is equal at its two cuts.
- Equal layers stay separate bits.

> **Note:** Comparing whole pictures costs `m` steps each, so the picture must be squeezed into one number.

## Coming Up With The Solution

### Example 1: two layers with different ends

Take 3 minutes, layer A on minutes 1 to 2 and layer B on minutes 2 to 3. Write the parities of (A, B) after minutes 0, 1, 2 and 3: (0,0), (1,0), (0,1), (0,0). Only the first and last are equal, so the single restful clip is minutes 1 to 3.

**Why this example?** It shows that the picture is about counts since the start, not about which layers are on now.

### Brute force

Try every start and extend it while keeping the set of odd layers. That is about 1.8 billion clip extensions at the limit.

### Optimal

Give each layer a random 60-bit code. A difference array gives the XOR of codes of layers on at minute `t`; XOR-ing these gives the parity picture after `t`. Each pair of equal pictures, including the empty one before minute 1, is one restful clip.

## Writing The Solution

Read the input, call `restfulClips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dome-layers-even-light-clips-run]]

The time complexity is O(n + m) on average and the extra space is O(n + m).

Common mistake: using the layer number as its code. Then 1 XOR 2 XOR 3 is zero and three odd layers look like none.

**Random codes turn a huge parity vector into one number you can hash.**
