## Samasya

**Dinon ke wo runs gino jo strict sabse kam value se shuru aur strict sabse badi value par khatam hote hain.**

```text
Input     Output
4         3
2 5 3 6
```

2 5 3 6 me jode 2 5 aur 3 6 sahi hain, aur poora run bhi, kyunki 2 sabse neeche aur 6 sabse upar hai. Baaki runs koi ek niyam todte hain.

## Samasya samjho

- Daur me kam se kam do din hote hain.
- Dono comparisons strict hain, to tie daur bigaad deta hai.
- Jawab lagbhag 5 billion ho sakta hai, to 64-bit type lo.

> **Note:** Dono niyam alag cheezein dekhte hain, isliye do alag stacks se sambhale ja sakte hain.

## Hal tak pahuncho

### Example 1: ek peak jo purane starts rok deta hai

1 7 2 3 lo. Aakhri value 3 ke liye sabse paas wali 3 ya usse badi value 7 hai. To sirf uske baad wale starts ginte hain, yaani 2. Aakhri value 7 ke liye start 1 ginta hai.

**Kyun ye example?** Shuru ka 1 kaafi chhota hai par beech ka 7 use baad ke dinon ke liye rok deta hai.

### Brute force

Har din se shuru karke aage chalo jab tak din start se upar hai, aur naye maximum gino. Badhte data par ye karib 5 billion steps hain.

### Optimal

Har din ko aakhri din j maano. High stack me ghatti values rehti hain; chhoti values pop karne ke baad top sabse paas wala "chhota nahi" din hai, aur start uske baad hona chahiye. Low stack me badhti values rehti hain, aur wahi din hain jo apne baad sabse chhote hain. Is stack me limit ke liye binary search karo aur aage wale gino, j ko chhod kar.

## Code likho

Input padho, `cleanRises` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cinema-clean-rise-stretches-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: high stack se barabar values bhi pop karna, jisse top par tie maan liya jaata hai.

**Do monotonic stacks ek daur ke dono siron ko alag-alag sambhal sakte hain.**
