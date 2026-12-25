## Samasya

**Stamp ke zyada se zyada K ghume hue presses se saare m pegs rango.**

```text
Input    Output
10 3 8   5
0 1 4    1 7 5 3 0
```

Turn 1 pegs 1, 2, 5 rangta hai. Turn 7 rangta hai 7, 8, 1. Turn 5 rangta hai 5, 6, 9 aur turn 3 rangta hai 3, 4, 7. Turn 0 se peg 0 bhi rang jaata hai. Ye 5 presses hain, aur 8 ki ijaazat hai.

## Samasya samjho

- Daant kahin bhi ho sakte hain, isliye turns ka jo niyam ek stamp ko suit kare wo doosre par fail hota hai.
- `K` presses ki sabse kam ginti nahi hai. Ye wo ginti hai jo hamesha kaafi hai.
- Peg ka pehla rang hi ginti me aata hai, baad wale kuch nahi badalte.

> **Note:** Limit me `ln n` ek ishaara hai: ye us chance se aata hai jo har press ke saath ghatta hai.

## Hal tak pahuncho

### Example 1: m = 100, n = 10

`rounds` 10 · ln 10 ko upar round karke 24 hai. Peg 0.9^24, yaani karib 0.08 chance se saada rehta hai. To 8 saade pegs ki ummeed hai. Har ek ko ek press do to 32 bante hain, aur limit 35 hai.

**Kyun ye example?** Sirf random presses karein to poore 35 ke baad bhi average me 2 ya 3 pegs saade rehte.

### Brute force

Pehle saade peg par har daant try karo aur peeche lauto. Ye presses ki ginti me exponential hai.

### Optimal

Random turn kisi ek peg ko `n/m` chance se rangta hai. `(m/n) · ln n` random presses ke baad peg zyada se zyada `1/n` chance se saada hai, to average me zyada se zyada `m/n` pegs saade hain. Ab chance ka sahara chhodo. Har saade peg ko ek press do jo us par daant rakhe. Average total zyada se zyada `K` hai, isliye turns ka koi chunav zaroor chalta hai, aur asal me lagbhag har try chal jaata hai. Agar try me `K` se zyada lagen, to use phenko aur naye turns lo. Ek try ka kharcha `(rounds + repairs) · n` hai, karib `m · ln m`.

## Code likho

Input padho, `stampRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-stamp-few-presses-run]]

Time complexity O(m log m) expected hai aur extra space O(m) hai.

Aam galti: saare `K` presses random karna. Tab aakhri kuch pegs sirf kismat se milte hain, aur badi ring me wo kismat kabhi nahi aati.

**Zyada kaam chance ko karne do aur chhota bacha hissa khud theek karo.**
