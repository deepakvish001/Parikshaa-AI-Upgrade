## Samasya

**Do rolls se theek `k` digits ka sabse bada code banao, har roll ka order bana rahe.**

```text
Input   Output
3       542
52
41
```

3 digits bharne wale do hi splits try hote hain: roll a se ek digit par 541, do par 542.

## Samasya samjho

- Har roll digits ki ek line hai jiska order nahi badal sakta.
- Dono rolls ko apni marzi se mila sakte ho.
- Sabhi codes me `k` digits hain, isliye unhe text ki tarah milana numbers milane jaisa hi hai.

> **Note:** Agar dono taraf agla digit ek sa ho, to uske peeche wale digits tay karte hain ki kis taraf se lena hai.

## Hal tak pahuncho

### Example 1: shuru me barabari

k = 3 aur rolls `67` aur `6` lo. Sirf ek jodna matter karta hai: dono taraf 6 hai. Pehle ka bacha hua `67` hai, jo `6` se bada hai, isliye pehle se lo. Phir 7 aur 6 me se 7, phir 6. Code 676 bana, jabki doosra 6 pehle lene par 667 banta.

**Kyun ye example?** Isse dikhta hai ki sirf agla digit barabari nahi tod sakta.

### Brute force

Positions ke har jode par chhodo ya lo, aur har jode aur length ka best string yaad rakho. Har roll me 500 digits par aise karib 250 million states hote hain, bahut slow aur bahut bade.

### Optimal

Tay karo ki roll a se kitne digits aayenge. Ek roll ke liye di gayi length ka best pick ek stack rakhta hai: jab tak digits kho sakte ho, chhota top hata do. Ab dono picks jodo: agla digit us taraf se lo jiska bacha hua text bada hai. Har possible split try karo aur sabse bada code rakho.

## Code likho

Input padho, `bestCode` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-two-racks-batch-code-run]]

Time complexity O(k · (n + m + k²)) hai aur extra space O(n + m) hai.

Aam galti: Single digits par `>=` se jodna. Barabari me ye kamzor taraf pehle kharch karke haar sakta hai.

**Ginti baanto, greedy se chuno, poore suffix se merge karo.**
