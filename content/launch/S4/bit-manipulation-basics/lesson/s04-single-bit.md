With 1 mask, `1 << i`, you can do 4 things to bit i of x. Here x is an `int` and 0 ≤ i ≤ 30.

| task | code | why it works |
|---|---|---|
| check bit i | `(x >> i) & 1` | move bit i to place 0, then keep only that bit |
| set bit i (make it 1) | `x \| (1 << i)` | OR with 1 turns a bit on; OR with 0 changes nothing |
| clear bit i (make it 0) | `x & ~(1 << i)` | the mask `~(1 << i)` is all 1s except at bit i |
| toggle bit i (flip it) | `x ^ (1 << i)` | XOR with 1 flips a bit; XOR with 0 keeps it |

A second way to check is `(x & (1 << i)) != 0`. Note the `!= 0`. The value of `x & (1 << i)` is 2^i when the bit is set, not 1, so writing `== 1` works only for i = 0.

**A hand run.** Take x = 21 = `0010101` and i = 2.

- Check: `21 >> 2` is 5 = `101`, and `5 & 1` is 1, so bit 2 is set.
- Clear: `1 << 2` is 4 = `0000100`. `~4` is all 1s except bit 2, and `21 & ~4` = `0010001` = 17.
- Toggle bit 3 of 21: `21 ^ 8` = `0011101` = 29. Bit 3 was 0 and is now 1.
- Set bit 2 again on 17: `17 | 4` = 21. We are back at the start.

**Set and clear are safe to repeat.** Setting a bit that is already 1 changes nothing. Clearing a bit that is already 0 changes nothing. Toggling twice gives back the start. So "set" and "clear" do not need an `if` in front of them; only "toggle" depends on the current value.

**A set kept in 1 number.** Worked example 2 keeps a gym timetable for a week. Bit 0 is Monday and bit 6 is Sunday, so any week is a number from 0 to 127. Each change is 1 operator: `plan |= 1 << i`, `plan &= ~(1 << i)` or `plan ^= 1 << i`. To print the days, it checks the 7 bits one by one. The last 2 changes, "clear Thu" when Thursday is already off and "set Mon" when Monday is already on, leave the plan at 65.

The program also keeps a plain bool array next to the mask and changes it the slow way. After every step it checks that the 2 agree. This is a good habit for any new bit code: write the slow, obvious version next to it, and compare.

**For a 64-bit x**, the mask must be 64-bit as well: `x |= 1LL << i` in C++ and `x |= 1L << i` in Java. With `1 << i` the shift happens in 32 bits first, and for i ≥ 31 the bit never reaches x. Section 7 shows the details.

**From 1 bit to a range of bits.** The same 3 moves work with any mask, not only `1 << i`. A mask with the lowest k bits set is `(1 << k) - 1`: for k = 3 it is `111` = 7. So `x & 7` keeps the last 3 bits of x, which is `x % 8` for x ≥ 0, and `x & ~7` clears them.
