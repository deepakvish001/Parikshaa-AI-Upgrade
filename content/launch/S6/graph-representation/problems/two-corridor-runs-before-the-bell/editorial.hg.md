## Samasya

**Corridors ki wo jodiyan gino jo ek room me milti hain aur milakar zyada se zyada T seconds leti hain.**

```text
Input   Output
5 5 9   4
1 2 6
1 3 2
4 1 9
1 5 3
2 3 7
```

Room 1 ke times 2, 3, 6 aur 9 hain, aur uski teen jodiyan 9 ke andar hain. Room 3 ke times 2 aur 7 hain, ek aur round. Room 2 me 6 aur 7 hain, yaani 13. Total 4.

## Samasya samjho

- Round corridors ki wo jodi hai jiska ek common room hai.
- Theek `T` seconds bhi allowed hai.
- Yahan do corridors sirf ek room share kar sakte hain, to koi round do baar nahi ginta.

> **Note:** Aakhri point ki wajah se har room ke andar alag gin sakte ho aur jod sakte ho.

## Hal tak pahuncho

### Example 1: chaar corridors wala ek room

Room ke times 1, 4, 5 aur 8 hain, aur T 9 hai. Sire 1 aur 8 hain: sum 9 fit hai, to 1 baaki teeno ke saath jodi banata hai. Phir 4 aur 8, 12 hai, to 8 hatao. 4 aur 5, 9 hai, fit: 1 aur. Ye room 4 deta hai.

**Kyun ye example?** Isme dono moves dikhte hain: ek jo kai jodiyan ek saath ginta hai aur ek jo lamba corridor hatata hai.

### Brute force

Corridors ki saari jodiyan try karo. 70000 corridors par ye karib 2.4 * 10^9 jodiyan hain.

### Optimal

Har room ke corridor times ki list banao. Saari lists me milakar `2 * m` numbers hote hain. List sort karo, phir `low` aur `high` rakho. Dono fit hon to `high - low` jodo aur `low` badhao. Warna `high` ghatao. Jawab karib 2.4 * 10^9 tak ja sakta hai, to 64 bits lo.

## Code likho

Input padho, `countRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-corridor-runs-before-the-b-run]]

Time complexity O(n + m log m) hai aur extra space O(n + m) hai.

Aam galti: room ke andar saari jodiyon par loop chalana, jo tab bahut slow hai jab ek room ke paas zyadatar corridors hon.

**Adjacency list se har node par ek chhota problem alag se solve kar sakte ho.**
