## Samasya

**Wo pehla strike batao jo sui ko upar se `w` nishaan ke andar laaye.**

```text
Input      Output
1          19 3
100 37 3
```

Record dooriyaan strike 1, 2, 3, 8 aur 19 par aati hain, dooriyaan 37, 26, 11, 4 aur 3. Pehli jo 3 se badi nahi, wo strike 19 hai.

## Samasya samjho

- Sui `m` nishaan wale dial par har strike me `v` nishaan koodti hai.
- Paas ka matlab nishaan 0 ke kisi bhi taraf.
- Strike 0 nahi ginta.

> **Note:** Wahi strike `w` ke andar pehla ho sakta hai jo pehle ki saari dooriyon ko maat de.

## Hal tak pahuncho

### Example 1: chhota dial

17 nishaan aur 5 ki chhalaang lo. Strike 1 nishaan 5 par hai. Strike 3 nishaan 15 par, doori 2. Strike 7 nishaan 1 par, doori 1. Euclid bhi yahi deta hai: 17 = 3·5 + 2, phir 5 = 2·2 + 1.

**Kyun ye example?** Records upar ke baari baari dono taraf girte hain, aur coefficient ka sign batata hai kaunsi taraf.

### Brute force

Strike by strike chalao. 10^18 strikes lag sakte hain.

### Optimal

`m` aur `v` par Euclid ka algorithm `remainder ≡ t·v (mod m)` banaye rakhta hai. Continued fractions ka ek classic fact hai ki agle remainder ke `|t|` se pehle koi strike maujooda remainder se paas nahi aata. Isliye pehla remainder `≤ w` pehle sahi strike ka hai. `t` positive ho to nishaan remainder ke barabar hai; `t` negative ho to `m − remainder`.

## Code likho

Input padho, `nearTop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-strike-near-the-top-run]]

Time complexity O(log m) per case hai aur extra space O(1) hai.

Aam galti: sirf upar ke turant baad wale nishaan dekhna.

**Euclid ke remainders ghoomti sui ke sabse paas lautne hain.**
