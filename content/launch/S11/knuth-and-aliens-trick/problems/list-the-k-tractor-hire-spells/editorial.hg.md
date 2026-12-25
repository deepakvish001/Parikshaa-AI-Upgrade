## Samasya

**lo se hi din wale theek k spells chuno jinka total sabse bada ho, aur unhe print karo.**

```text
Input           Output
6 2 2 3         15
4 5 -6 3 3 -2   1 2
                4 5
```

Do acche din-jode 1-2 aur 4-5 hain; kharab din 3 chhod diya jaata hai.

## Samasya samjho

- Spell me `lo` se `hi` tak din hote hain.
- Spells chhoo sakte hain par overlap nahi karte.
- Akela `-1` matlab spells fit nahi hote.

> **Note:** Kai plans tie ho sakte hain, to koi bhi best plan chalega.

## Hal tak pahuncho

### Example 1: saare din barabar

4 din lo jinka profit 0 hai, k = 2, length 1 se 4. Fee 0 par sabse kam wale plan me 0 spells hain aur sabse zyada wale me 4 ek-din ke spells. Din 2 ke baad dono plans khali hain aur bada plan 2 spells aage hai. To uske pehle 2 spells lo.

**Kyun ye example?** Ties hi wo jagah hai jahan seedha trick value deta hai par plan nahi.

### Brute force

Ginti aur dinon wali table karib k guna n guna length range leti hai, 50000 ke liye namumkin.

### Optimal

Best total k me concave hai, to har spell ki fee par binary search karo. Ek fee ke liye prefix DP, lo se hi din pichhe ke starts par window maximum ke saath, linear hai. Sabse chhoti fee par, jahan sabse kam ginti k se zyada nahi, sabse kam wala plan A aur sabse zyada wala B banao. d = k minus A ka size. Agar B ka spell t = i + d, A ke spell i ke andar hai, to usse pehle B lo, phir B ke start se A ke end tak ek spell, phir baaki A; dono lengths sahi rehti hain. Warna dono me khali ek din hai jahan B ke d zyada spells khatam hue hain: usse pehle B aur baad me A.

## Code likho

Input padho, `hireSpells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:list-the-k-tractor-hire-spells-run]]

Time complexity O(n log S), S is the range of the fee hai aur extra space O(n) hai.

Aam galti: Aakhri DP run ka plan print kar dena; uski ginti k se alag ho sakti hai.

**Ek hi keemat par do optimal plans ko kaat kar jodo to beech ki koi bhi ginti milti hai.**
