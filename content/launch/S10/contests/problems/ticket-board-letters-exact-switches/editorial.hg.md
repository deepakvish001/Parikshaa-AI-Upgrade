## Samasya

**`u` letters `U` aur `n - u` letters `N` wali, theek `k` switches ki sabse chhoti row print karo, ya `-1`.**

```text
Input   Output
7 2 4   NNNUNUN
```

Chaar switches matlab paanch blocks. `N` se shuru karne par teen `N` blocks aur do `U` blocks bante hain, aur extra `N` letters aage jaate hain.

## Samasya samjho

- Block barabar letters ka sabse lamba tukda hai, aur `k` switches wali row me `k + 1` blocks hote hain.
- Blocks baari baari badalte hain, to pehla letter tay karta hai ki har letter ko kitne blocks milenge.
- Jis letter ki copies hain use kam se kam ek block chahiye, aur har block ko kam se kam ek copy.

> **Note:** `N` se shuru karna `U` se shuru karne se hamesha behtar hai, to pehle wahi try karo.

## Hal tak pahuncho

### Example 1: switches ki odd ginti

8 tickets lo, 5 urgent, 3 switches. 4 blocks hain, `N` se shuru karein to har letter ke 2. `N` ke 3 letters hain, to pehle `N` block me 2 aur doosre me 1. `U` blocks me 1 aur 4. Row `NNUNUUUU` hai.

**Kyun ye example?** Dono letters ki extra copies hain, aur wo alag alag siron par jaati hain.

### Brute force

Saari `2^n` rows dictionary order me try karo aur pehli sahi par ruko. 20 tickets tak chalta hai, 200000 par nahi.

### Optimal

Blocks gino, phir har shuruaati letter ke liye `N` aur `U` ke blocks gino. Shuruaat tabhi mumkin hai jab har ginti copies se zyada na ho, aur 0 tabhi ho jab copies bhi nahi. Phir bharo: pehla `N` block saare extra `N` leta hai, to row zyada se zyada `N` se shuru hoti hai. Aakhri `U` block saare extra `U` leta hai, to `U` jitna der se ho sake utna der se aata hai.

## Code likho

Input padho, `ticketBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ticket-board-letters-exact-swi-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `k = 0` wala case bhoolna, jahan ek letter ko block nahi milta aur uski koi copy nahi honi chahiye.

**Switches nahi, blocks gino; row apne aap ban jaati hai.**
