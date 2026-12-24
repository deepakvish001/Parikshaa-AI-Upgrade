## Samasya

**Aise raaste par sabse zyada camps dhoondho jiski unchai ek chotee tak chadhe aur phir utre.**

```text
Input            Output
7                5
5 3 8 1 10 4 2
1 1 2 3 3 4
```

Raasta 4, 2, 1, 3, 5 paanch camps me 1 se 10 metre chadhta hai. Camp 7 wala lamba raasta pehle utarta hai phir chadhta hai, to wo nahi ginta.

## Samasya samjho

- Har do camps ke beech raasta ek hi hai.
- Dono strict niyam zaruri hain: barabar unchai trek khatam kar deti hai.
- Chotee raaste me kahin bhi ho sakti hai, sire par bhi.

> **Note:** Aam sabse lamba path unchai nahi dekhta, to wo ghaati wala raasta de sakta hai.

## Hal tak pahuncho

### Example 1: ek muda hua raasta

Camp 1 unchai 5 par lo, uske neeche camp 2 unchai 2 aur camp 3 unchai 7, aur camp 3 ke neeche camp 4 unchai 4. Camp 1 se camp 2 wali baah sirf utarti hai. Camps 3 aur 4 wali baah 7 tak chadh kar utarti hai. Milkar wo 2, 5, 7, 4 padhte hain: chaar camps.

**Kyun ye example?** Chotee, camp 3, wo camp nahi jahan dono baahein milti hain.

### Brute force

Har camp se walk shuru karo. Ek lambi chadhai wali trail par ye karib 5 billion steps hain.

### Optimal

fall[v] ko sirf utarne wali best baah me v ke neeche ke camps maano, aur hill[v] wahi us baah ke liye jo pehle chadh sakti hai phir utarti hai. Neeche wali unchai ka child utarne wali baah deta hai, jo hill baah bhi hai. Uncha child sirf hill baah deta hai. p par mudne wala raasta do alag children leta hai, aur kam se kam ek baah utarne wali honi chahiye. To child jodne se pehle use p ke paas pehle se maujood baah se dono tarike se jodo. Akeli hill baah bhi trek hai.

## Code likho

Input padho, `summitTrek` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:single-summit-trek-most-camps-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: do aisi baahein jodna jo dono pehle chadhti hain. Us raaste me do chotiyan hoti hain.

**Shakl wale niyam ke path me shakl ke har hisse ki baah alag rakho.**
