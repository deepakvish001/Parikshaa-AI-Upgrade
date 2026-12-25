## Samasya

**`n` wishes ki un lists ko gino jinke liye habit best plan se theek `d` zyada brews karti hai.**

```text
Input     Output
3 2 3 1   6
```

27 me se chhe lists me ek extra brew hai, jaise 3 2 1: habit teen baar brew karti hai, best plan do baar.

## Samasya samjho

- Habit tay hai. Best plan koi bhi kettle khaali kar sakta hai aur use future pata hai.
- Dono ek jaisi kettles se shuru karte hain, kinds `1` se `c`.
- Sirf difference gina jaata hai, brews ki ginti nahi.

> **Note:** List badhne par difference kabhi kam nahi hota.

## Hal tak pahuncho

### Example 1: 3 kinds, 2 kettles, list 3 1 3 2

Kaveri 3 ke liye 2 khaali karti hai, 1 aur 3 serve karti hai, phir 2 ke liye 1 khaali karti hai: do brews. Best plan 3 ke liye 1 ya 2 khaali kar sakta hai, par use agla 1 chahiye, to wo bhi do baar brew karta hai. Koi extra brew nahi hai.

**Kyun ye example?** Habit ka brew extra tab hi hai jab kisi sabse saste plan ke paas wo kind ab bhi ho.

### Brute force

Saari `k^n` lists try karo. 14 kinds aur 100 guests ke saath ye namumkin hai.

### Optimal

Har kind ko uski last serving ke order ki jagah se bulao. Tab wish ek jagah `j` hai, aur har jagah ek hi kind hai, to kuch khota nahi. Habit ke paas hamesha jagah 1 se `c` hai. Best plan ke liye kinds ke har set ke sabse kam brews rakho. Sabse saste sets wo hain jinki pehli `h[i]` jagahon me kam se kam `i` kinds hain. Wish `j > h[c]` par ek brew lagta hai, aur limits `1, h[2] + 1, ..., h[c] + 1` ban jaati hain. Warna pehla `h[i] ≥ j` dhoondho, use hatao, usse pehle ki limits me ek jodo aur aage 1 rakho. Zyada se zyada 1716 states hain. Guests, state aur extra brews par DP chalao; extra brew tab hota hai jab `c < j ≤ h[c]`.

## Code likho

Input padho, `extraBrews` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:guest-house-kettles-extra-brew-run]]

Time complexity O(S · k · n · d), S = C(k - 1, c - 1) ≤ 1716 states hai aur extra space O(S · d) hai.

Aam galti: kinds ke asli naam rakhna. Tab state me 14 tak kinds ka order bhi aa jaata hai.

**Naam waise rakho jaise process dekhta hai, aur bahut bada automaton chhota ho jaata hai.**
