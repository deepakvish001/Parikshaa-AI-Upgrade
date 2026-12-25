## Samasya

**Near baskets, far baskets aur free throws ki ginti se team ke points nikaalo.**

```text
Input   Output
8 3 2   Points: 27
```

8 near basket hain, to 16 points. 3 far basket hain, to 9 points. 2 free throws 2 points jodte hain. Total 27 hai.

## Samasya samjho

- Pehla number near baskets ginta hai, har ek 2 points ka.
- Doosra far baskets, har ek 3 points ka.
- Teesra free throws, har ek 1 point ka.

> **Note:** Input me baskets ki ginti hai, points nahi.

## Hal tak pahuncho

### Example 1: ek chhota match

Maan lo input `4 1 3` hai. Chaar near basket 8 points dete hain. Ek far basket 3 points deta hai. Teen free throws 3 points. 8, 3 aur 3 jodne par 14 aata hai, to hum `Points: 14` print karte hain.

**Kyun ye example?** Teeno gintiyan alag hain aur unki values bhi, isliye values gadbad hui to jawab badal jaata hai.

### Brute force

Zero se shuru karo aur har basket ke liye uski value ek baar jodo. Zyada se zyada 150 baskets hain to ye tez hai, par ek line ke jod se lamba hai.

### Optimal

Ek tarah ka har basket hamesha utne hi points deta hai. To us tarah ke points ginti guna value hain. `2 * near + 3 * far + free` nikaalo, use variable me rakho aur label `Points:` ke baad print karo. Multiplication addition se pehle hota hai, to yahan brackets ki zaroorat nahi.

## Code likho

Input pehle se padha hua hai. Baaki program comment ki jagah likho.

[[code-tabs]]

## Jaancho aur seekho

[[visual:basketball-total-points-board-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: teeno gintiyan seedha jod dena aur bhool jaana ki near aur far basket ek se zyada points dete hain.

**Ginti guna value, phir jodo.**
