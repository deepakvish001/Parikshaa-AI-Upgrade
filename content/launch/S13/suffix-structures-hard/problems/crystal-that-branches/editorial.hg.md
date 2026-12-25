## Samasya

**Har atom ke liye seed se us tak ki string ke alag substrings gino.**

```text
Input         Output
7             1 2 2 5 8 8 11
1 1 2 4 4 5
bbbabba
```

Atom 7 ki line `bbaba` hai. Usme `bbab` ke 8 patterns hain aur naye `aba`, `baba` aur `bbaba`, milkar 11.

## Samasya samjho

- `v` ke liye sirf `v` ke upar ke atoms matter karte hain, doosri branch kabhi nahi.
- Barabar lines ko barabar counts milte hain.
- `v` ka naya pattern hamesha `v` par khatam hota hai.

> **Note:** Saari lines milkar ek billion se zyada letters ki ho sakti hain, isliye unhe likha nahi ja sakta.

## Hal tak pahuncho

### Example 1: do branches me same letters

Maano seed `a` hai, uska child `b`, aur uske do children `a` aur `b`. Line `ab` me 3 patterns hain. `aba` ke liye ending `a` purana hai, to 3 - 1 = 2 naye: 5. `abb` ke liye ending `b` purana hai: ye bhi 5.

**Kyun ye example?** Dono children apne parent ke count se phir shuru karte hain.

### Brute force

Har line ke saare substrings ek set me daalo. 50000 letters ki sirf ek line me hi 1.25 billion hote hain.

### Optimal

`v` ka count uske parent ka count plus `depth - x` hai, jahan `x` upar ke kisi atom ki line ke saath sabse lamba common ending hai. Saari lines ka ek suffix automaton banao, chhoti lines se lambi ki taraf. Uske link tree ka preorder lines ko reversed strings se sort karta hai, aur do lines ka common ending unke lowest common ancestor ki length hai, yaani ek range minimum. `v` ka best partner upar ke atoms me is order ke do padosiyon me se ek hai. To sorted set ke saath depth-first chalo, atom par aate hi daalo aur chhodte waqt nikaalo.

## Code likho

Input padho, `lineVarieties` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crystal-that-branches-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: ek line ke automaton ke steps undo karna. Uska kharcha sirf average me chhota hai, aur undo mehnge steps ko dohrata hai.

**Strings ke sorted order me best partner hamesha ek padosi hota hai.**
