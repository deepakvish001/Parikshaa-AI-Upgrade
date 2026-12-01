XOR has 4 facts that make it special. For any whole numbers a, b and c:

1. `a ^ 0` = a: XOR with 0 changes nothing.
2. `a ^ a` = 0: a value cancels itself.
3. `a ^ b` = `b ^ a`, and `(a ^ b) ^ c` = `a ^ (b ^ c)`: order and grouping do not matter.
4. So `a ^ b ^ b` = a: XOR with b 2 times undoes itself. XOR is its own inverse.

Put them together: **XOR a list of values, and every value that appears an even number of times cancels out.** What is left is the XOR of the values that appear an odd number of times. That is the whole idea behind "every number appears 2 times except one": the answer is the XOR of all of them, found in 1 pass with 1 variable. A missing value works the same way: XOR the full list with the list that has a value missing, and only the missing one is left.

**XOR is addition without the carry.** Bit by bit, 0 + 0 = 0, 0 + 1 = 1 and 1 + 1 = 0 when you throw the carry away. AND marks where the carries are. So `a + b` = `(a ^ b) + 2 * (a & b)`. For 13 and 6: `13 ^ 6` = 11 and `13 & 6` = 4, so 11 + 8 = 19 = 13 + 6.

**XOR compares.** Bit i of `a ^ b` is 1 exactly when a and b differ at bit i. So popcount of `a ^ b` counts the places where they differ, and `a ^ b` is 0 only when a = b.

**What XOR cannot do.** XOR only keeps "odd or even" for each bit. It does not know the order of the values, and it cannot count past 2. If every value appears 3 times except one, the XOR of all of them is not the answer. Such problems need a different idea, such as counting each bit. And if 2 values appear once each, XOR gives you their XOR, not the 2 values; you need 1 more step to split them.

Worked example 3 shows the facts at work:

- the 4 facts on a = 13 and b = 6;
- a swap of 2 numbers with 3 XORs, `p ^= q; q ^= p; p ^= q;`. It is nice to see, but in real code use `swap` in C++ or a temporary variable in Java. The XOR swap breaks when p and q are the same variable, since `p ^= p` makes it 0;
- a toy cipher. It XORs every character of `MEET AT GATE 4` with the key 23, prints the codes in hex, and gets the message back by XORing with 23 again. Never use this for real secrets: 1 known letter gives away the key;
- a checksum, the XOR of all character codes of a bus ticket. A typo in 1 character changes it: `BUS42` gives 66 and `BUS43` gives 67. But a swap of 2 letters does not change it, because XOR does not care about order: `BSU42` gives 66 too.
