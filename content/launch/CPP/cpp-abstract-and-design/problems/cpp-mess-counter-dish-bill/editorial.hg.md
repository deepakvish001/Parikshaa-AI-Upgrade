## Samasya

**Ek hi list teen tarah ki dishes rakhe aur har ek se sahi daam le, kaise?**

```text
Input   Output
3       76
T 2     36
C 4     90
S 4     total 202
```

Pehla order thali hai, to `60 + 8 * 2` yaani 76. Chaar cup mein ek free, to teen ka paisa: 36. Chaar mithai 100 ki, 10 kam karke 90. Jod 202 hai.

## Samasya samjho

- Saare orders base pointers ke ek vector mein hain.
- Cost maangte waqt program kabhi nahi poochta ki order kis kind ka hai.

> **Note:** chhoot ek hi baar milti hai, chahe kitne bhi piece hon.

## Hal tak pahuncho

### Example 1: doosra counter

`C 7` aur `T 1` lo. Chai mein `7 / 3` yaani 2 cup free, paanch ka paisa: 60. Thali mein `60 + 8` yaani 68. Vector mein do `unique_ptr<Dish>` hain, aur wahi call `d->cost()` har ek ke liye alag function chalati hai.

**Kyun ye example?** loop dono ke liye same hai, aur sirf object tay karta hai ki kaunsa rule chalega.

### Brute force

Har order ke liye ek letter aur number rakho aur jahan daam chahiye wahan `if` ki chain likho. Chal jaata hai, par nayi dish aaye to har chain dhoondhni padti hai.

### Optimal

`Dish` mein sirf vaada rakho: pure virtual `cost` aur virtual destructor. Har child apna number rakhta hai aur `cost` override karta hai. `unique_ptr<Dish>` base ke through delete karta hai, isliye destructor virtual hona zaroori hai.

## Code likho

Ek `Dish` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: free cups ko galat taraf round karna: do cup par koi cup free nahi.

**Saajha vaada abstract base mein rakho aur har class apna rule khud rakhe.**
