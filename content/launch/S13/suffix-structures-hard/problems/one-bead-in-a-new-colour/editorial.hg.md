## Samasya

**Ek bead ko naye rang me paint karo taaki alag patterns ki ginti sabse badi ho.**

```text
Input    Output
6        5 18
abaaab
```

`abaaab` ka bead 5 paint karne se naye rang wale 10 patterns bante hain aur 8 purane bachte hain. Koi aur bead 18 nahi deta.

## Samasya samjho

- Naye rang wale saare patterns alag hain, kyunki wo rang ek hi jagah par hai.
- Purana pattern bachta hai agar uski kam se kam ek jagah chhui na gayi ho.
- Barabar variety par sabse chhota bead number jeetta hai.

> **Note:** Variety karib 5 billion ho sakti hai, to 64 bits use karo.

## Hal tak pahuncho

### Example 1: ek pattern ki overlap karti jagah

`aaaa` lo. Pattern `aaa` ke ends 3 aur 4 hain. Uski jagah beads 1-3 aur 2-4 hain, to bead 2 ya 3 paint karne se wo mit jaata hai. Formula bhi yahi kehta hai: `4 - 3 + 1 = 2` se `3` tak. `aa` ke ends 2 aur 4 hain, to 3 se 2 tak ka interval khaali hai: wo hamesha bachta hai.

**Kyun ye example?** Ek hi string ke lambe patterns mit sakte hain jabki chhote surakshit hain.

### Brute force

Har bead paint karo aur saare patterns phir se gino. Tez ginti ke saath bhi ye karib 10 billion steps hain.

### Optimal

Bead `i` paint karne se `i * (n - i + 1)` naye patterns bante hain. Length `l`, pehle end `a` aur aakhri end `b` wala pattern theek `b - l + 1` se `a` tak ke beads ke liye khota hai. Ek automaton state ke saare patterns ke `a` aur `b` same hain, to unke baayein ant lagataar numbers hain. Second difference array me do marks saare baayein ant jod dete hain, aur ek mark `a` ke baad unhe hata deta hai. Phir ek pass har bead ka nuksaan deta hai.

## Code likho

Input padho, `bestBead` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-bead-in-a-new-colour-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pattern ki sirf pehli jagah dekhna. Wo baad wali jagah par bach sakta hai.

**Ek bead kisi pattern ko mita sakta hai ya nahi, ye sirf pehli aur aakhri occurrence tay karti hain.**
