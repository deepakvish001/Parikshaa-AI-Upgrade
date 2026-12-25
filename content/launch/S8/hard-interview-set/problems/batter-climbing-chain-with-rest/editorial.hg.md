## Samasya

**Badhte scores ki sabse lambi reel dhoondo jisme picks ke beech kaafi rest ho.**

```text
Input                  Output
7 2 3                  3
10 12 11 13 15 20 16
```

Reel 10, 13, 16 matches 1, 4 aur 7 leti hai. Har badhav 3 hai jo allowed hai, aur matches kaafi door hain. Chaar matches ki koi reel nahi hai.

## Samasya samjho

- Picks matches ka order rakhte hain.
- `G` batata hai ki do picks match number me kitne paas ho sakte hain.
- `D` batata hai ki score kitna badh sakta hai; kam se kam 1 badhna zaroori hai.

> **Note:** Barabar scores ek ke baad ek kabhi nahi aate.

## Hal tak pahuncho

### Example 1: do matches ke rest wala season

Scores 4, 6, 5, 7, G = 2 aur D = 3. Match 1 ko 1 milta hai. Match 2 kisi ke baad nahi aa sakta, match 1 bahut paas hai. Match 3, match 1 ke baad aa sakta hai (4 se 5), to 2. Match 4, match 2 ke baad (6 se 7), to 2. Jawab 2.

**Kyun ye example?** Isse dikhta hai ki sabse paas wala match aksar allowed nahi hota.

### Brute force

Har match ke liye har purana match check karo. 100000 matches par ye karib paanch billion checks hain.

### Optimal

`best[i]` match `i` par khatam hone wali sabse lambi reel maano. Ye `j ≤ i - G` aur `score[j]` `score[i] - D` se `score[i] - 1` wale sabse bade `best[j]` se ek zyada hai. `best` ko score par index wale max segment tree me rakho. Match `i` handle karne se theek pehle match `i - G` tree me daalo; tab tree me wahi matches hain jo kaafi peeche hain. Har step ek update aur ek query hai.

## Code likho

Input padho, `longestClimb` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:batter-climbing-chain-with-res-run]]

Time complexity O(n log V), V is the largest score hai aur extra space O(n + V) hai.

Aam galti: match ka jawab nikalte hi use tree me daal dena, jisse rest ka rule toot jaata hai.

**Doori ka rule insert karne me deri ban jaata hai.**
