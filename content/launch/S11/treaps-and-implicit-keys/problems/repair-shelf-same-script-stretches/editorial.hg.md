## Samasya

**Inserts aur removals ke beech folios ki line sambhalo, aur sabse lamba stretch aur stretches ki ginti batao.**

```text
Input     Output
4         3 1
1 0 3 7   5 1
1 3 2 7   4 3
1 2 4 5   5 1
2 3 6
```

Aakhri removal dilchasp hai: script 7 ke do hisse phir milte hain aur unhe ek ginna padta hai.

## Samasya samjho

- Packet `c` folios ki tarah ghusta hai, jo ek-ek rakhne ke liye bahut zyada hain.
- Jagah folios ginti hai, stretches nahi.
- Stretches maximal hain, to do ek jaise padosi alag nahi rehte.

> **Note:** Length 3 · 10^13 tak jaati hai, to 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: jodne wala removal

Script 4 ka width 6 wala, script 9 ka width 2 wala aur script 4 ka width 3 wala stretch lo. Jagah 6 se 8 hatao. Kaat pehle stretch ka 1 folio aur beech wala poora le jaati hai. Bachta hai script 4 ka 5 aur 3, yaani 8 ka ek stretch.

**Kyun ye example?** Removal stretch ko kaatta bhi hai aur ek jaisi scripts ke beech seam bhi banata hai.

### Brute force

Har folio ki list entry rakho aur har event ke baad walk karo. 10^9 folios wale packets to store bhi nahi ho sakte.

### Optimal

Har stretch ka ek node width ke saath rakho. Node apne neeche ke folios, nodes ki ginti aur sabse badi width bhi jaanta hai. Folio count se split karo, aur count node ke andar pade to use do nodes me kaato. Do lines merge karne se pehle left ka aakhri aur right ka pehla node dekho. Script same ho to right wala nikaalo aur uski width left wale me jodo. Jawab root ki sabse badi width aur node count hain.

## Code likho

Input padho, `scriptStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:repair-shelf-same-script-stret-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: seam sirf insert ke baad theek karna. Removal bhi seam banata hai.

**Items nahi, runs rakho, aur marammat sirf seams par karo.**
