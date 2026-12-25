## Samasya

**Ek nayi cable aise lagao ki vital cables kam se kam rahen.**

```text
Input   Output
6 6 3   0
3 5 6
1 2
2 3
3 1
2 4
4 5
1 6
```

Sample 1 me loop 1-2-3 safe hai. Cables 2-4, 4-5 aur 1-6 me se har ek kisi dish ko kaat deti hai. 5 se 6 tak cable teeno ko ek loop par le aati hai, isliye jawab 0 hai.

## Samasya samjho

- Loop wali cable kabhi vital nahi hoti.
- Bina loop wali cable (bridge) tabhi vital hai jab dono taraf dish ho.
- Do rooms ke beech nayi cable unke purane raste ki har cable ko safe kar deti hai.

> **Note:** Parallel cables loop banati hain, isliye sirf wahi cable skip karo jisse aaye ho.

## Hal tak pahuncho

### Example 1: ek path aur ek bekaar arm

Rooms 1-2-3-4 ek line me lo, dishes 1 aur 3 par, aur room 5 ko 2 se latkao. Vital cables 1-2 aur 2-3 hain. Cable 3-4 aur cable 2-5 kisi dish tak nahi jaati. 1 se 3 tak nayi cable se jawab 0 aata hai.

**Kyun ye example?** Isme kaam ke bridges ke saath bekaar bridges bhi hain.

### Brute force

Har nayi cable try karo aur phir har purani kaato. 50000 rooms par nayi cables hi ek billion se zyada hain, to ye chal nahi sakta.

### Optimal

Ek DFS se low values milti hain, to bridges pata chalte hain, aur har room ke neeche ki dishes bhi gin lete hain. Bridge vital hai jab neeche ki ginti 0 se badi aur `k` se chhoti ho. Vital bridge ko length 1 aur baaki tree cables ko length 0 do. Is tree ka sabse lamba path ek nayi cable theek kar sakti hai. Use vital bridges ki ginti me se ghatao.

## Code likho

Input padho, `vitalLinks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-cable-fewest-vital-dish-li-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sabse lamba path saare bridges par naapna, un par bhi jo kisi dish tak nahi jaate.

**Pehle wo gino jo matter karta hai, phir uski sabse lambi chain theek karo.**
