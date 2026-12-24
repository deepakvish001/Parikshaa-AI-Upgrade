## Samasya

**Har match ke liye batao ki zyada se zyada ek behtar score ke saath kitna peeche ja sakte ho.**

```text
Input         Output
6             1 2 3 2 4 2
5 3 4 2 3 1
```

Paanchve match me 3 points hain. Peeche 2, phir 4 (ek behtar), phir 3, phir 5 milta hai, jo ek zyada hai, to run 4 hai.

## Samasya samjho

- Behtar matlab strictly zyada points.
- Run current match par khatam hota hai aur jitna allowed ho utna lamba hai.
- Wo doosre sabse nazdeeki behtar match ke theek baad rukta hai.

> **Note:** Pehle do se kam behtar matches hon to run match number hi hai.

## Hal tak pahuncho

### Example 1: do behtar scores door-door

8, 1, 6, 2, 3 lo. Aakhri match, 3, se pehle behtar scores 6 aur 8 hain. Doosra 8 hai, match 1 par, to run 5 − 1 = 4.

**Kyun ye example?** Isse dikhta hai ki sirf doosra behtar score matter karta hai, beech me kitne bhi chhote hon.

### Brute force

Har match se peeche chalo aur behtar scores gino. Badhte scores par har walk shuru tak jaata hai, karib 5 billion steps.

### Optimal

Matches right se left padho, taaki ek match apne baad walon ko jawab de sake. Do stacks rakho: jinhe koi behtar score nahi mila aur jinhe ek mila. Naya match aate hi doosre stack ke har chhote match ko doosra behtar mil gaya, to uska run bharo. Phir pehle stack ka har chhota match kram banaye rakhte hue doosre me jaata hai. Har match har stack me ek hi baar aata hai.

## Code likho

Input padho, `formRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:badminton-form-run-one-better-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: items ko seedha ek-ek karke udhar daalna, jo unka kram ulta karke doosra stack bigaad deta hai.

**Doosri badi value ke liye items ko ek stack se agle stack par chadhne do.**
