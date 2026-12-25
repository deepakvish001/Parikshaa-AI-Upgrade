## Samasya

**Log ke wo kam se kam letters batao jo dono orders ke kisi mel se na milein.**

```text
Input     Output
idli      1
tea
itdeaxi
```

`i`, `t`, `d`, `e`, `a` dono cooks se bilkul mil jaate hain. Aakhri do jagahon par `l`, `i` ke saamne `x`, `i` hain, to 1 letter galat hai.

## Samasya samjho

- Dono cooks ki har dish ek baar aati hai.
- Har cook ka kram bana rehta hai.
- Galat letter ka daam 1 hai.

> **Note:** Ek cook ki `i` aur doosre ki `j` dishes ke baad agli log jagah hamesha `i + j` hoti hai.

## Hal tak pahuncho

### Example 1: jaldi me accha lagne wala faisla

`a` `pq`, `b` `pr` aur log `prpq` lo. Pehle cook se `p` lena theek lagta hai, par phir `r` ko `q` banna padega. Pehle doosre cook se `p`, `r` aur phir `pq` lene par 0 galat letters hain.

**Kyun ye example?** Dono cooks `p` se shuru karte hain, to jaldi ka faisla galat ho sakta hai.

### Brute force

Log ki har jagah par dono cooks aazmao. Ye 2 ki power log ki lambaai hai, 2^2000 tak.

### Optimal

State ye hai ki har cook ne kitni dishes di. Aakhri dish `a` ya `b` se aayi; log letter se alag ho to 1 jodo, aur chhota lo. Pehli row aur column me sirf ek cook hai. Ek row rakho.

## Code likho

Input padho, `fewestWrong` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-cooks-one-tray-log-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: jab dono agli dishes fit hon tab greedy faisla lena.

**Do sequences ek line bharein to grid banta hai, aur line ki jagah dono indices ka jod hai.**
