## Samasya

**Glowing groups ki ginti ke square ki expected value nikalo.**

```text
Input   Output
2       249561089
50 50
1 2
```

Aadhe chance wale do bulbs 1/4 me koi group nahi dete aur baaki me ek, to expected square 3/4 hai.

## Samasya samjho

- Bulbs independently jalte hain.
- Taar do groups ko tabhi jodta hai jab dono bulbs jalein.
- Square sirf average se nahi nikalta.

> **Note:** Tree me groups ki ginti hai jalte bulbs minus wo taar jinke dono sire jalte hain.

## Hal tak pahuncho

### Example 1: teen aadhe bulbs ki line

Line me teen bulbs, har ek 1/2. 8 cases me 0, 1, 1, 1, 1, 2, 1, 1 groups hain. Squares ka jod 10 hai, to jawab 10/8.

**Kyun ye example?** Sirf beech wala band aur dono sire jalte wala case 2 groups deta hai, aur square me wo 4 ginta hai.

### Brute force

Jalte bulbs ke saare 2^n sets try karo. 50000 bulbs me ye namumkin hai.

### Optimal

Har subtree aur root ki har state ke liye teen jod rakho: chance W, chance times X (S), chance times X² (Q). Child pehle jude hisse se independent hai. X = X1 + X2 se naye jod W1·W2, S1·W2 + W1·S2 aur Q1·W2 + 2·S1·S2 + W1·Q2 hain. Parent jalta ho to pehle jalte child ko X - 1 kar do.

## Code likho

Input padho, `expectedBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signboard-glowing-groups-squar-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: expected groups ko square kar dena.

**Second moment ke liye ginti, jod aur squares ka jod saath le chalo aur merge karo.**
