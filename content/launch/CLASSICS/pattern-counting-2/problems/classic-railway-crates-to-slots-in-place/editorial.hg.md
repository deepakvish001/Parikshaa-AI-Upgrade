## Samasya

**`i` wale item ko place `idx[i]` me rakho, har `i` ke liye, O(1) extra memory ke saath.**

```text
Input            Output
5                10 20 30 40 50
50 10 20 30 40
4 0 1 2 3
```

Targets `4 0 1 2 3` hain, to label 50 aakhri slot me jaata hai aur baaki ek-ek slot left aate hain.

## Samasya samjho

- `v[i]` wo label hai jo abhi slot `i` me hai.
- `idx[i]` batata hai wo crate kahan jaana chahiye, aur saare targets alag hain.
- `idx` ko bigaad sakte ho; sirf `v` print hota hai.

> **Note:** Targets alag-alag loops banate hain, isliye ek slot se swaps ki chain hamesha band hoti hai.

## Hal tak pahuncho

### Example 1: do loops

Labels `A B C D` aur targets `2 3 0 1` lo. Slot 0 par slot 2 se swap karo: `C B A D`, slot 2 ho gaya. Slot 0 ka target ab 0 hai, to wo bhi ho gaya. Slot 1 par slot 3 se swap karo: `C D A B`. Saare targets match hain.

**Kyun ye example?** Isse dikhta hai ki agle slot par bhi jaana zaruri hai, kyunki ek loop saare crates cover nahi karta.

### Brute force

Har label ko doosre array me uske target par likho. Time linear hai par extra memory bhi linear, jo task me mana hai.

### Optimal

Slot `i` par ruke raho. Jab tak uska crate kisi aur slot `t` ka hai, dono crates swap karo, label aur target dono. `t` par bheja gaya crate ab hamesha ke liye set hai. Isliye loop nested hone par bhi total swaps `n` se kam hain.

## Code likho

Input padho, `rearrange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-railway-crates-to-slot-run]]

Time complexity O(n) hai aur extra space O(1) extra hai.

Aam galti: Sirf labels swap karna, ya `if` likhna jahan `while` chahiye. Ek swap ke baad slot `i` me aaya naya crate bhi kahin aur ka ho sakta hai.

**Har swap ek item ko ghar bhejta hai, isliye loops par swap karna linear hai.**
