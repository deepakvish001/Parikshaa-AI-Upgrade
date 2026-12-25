## Samasya

**Sabse chhota block batao jise dobara likhne par chaaron letters length/4 baar aayein.**

```text
Input      Output
BPBSBFBF   3
```

Pehle sample me B 4 baar aata hai aur block ke bahar sirf 2 baar reh sakta hai. Do B slots do ki doori par hain, to block 3 slots ka hai.

## Samasya samjho

- Block string ka ek lagataar hissa hai.
- Block ke andar kuch bhi likh sakte ho.
- Roster pehle se fair ho to length 0 ka block kaafi hai.

> **Note:** Kaunse letters likhne hain ye tay karne ki zarurat nahi. Sirf bahar wale letters matter karte hain.

## Hal tak pahuncho

### Example 1: do letters zyada hain

BBSPSPFF lo, jisme limit 2 hai. B, S, P aur F sab do baar aate hain, to ye pehle se fair hai aur jawab 0 hai. Ab BBBPSSFF lo. B 3 baar, P ek baar, S do baar aur F do baar aata hai. Ek B ka block kaafi hai, kyunki use P likha ja sakta hai.

**Kyun ye example?** Isse dikhta hai ki block ko sirf extra letters hatane hote hain. Jo letters kam hain wo uske andar likh diye jaate hain.

### Brute force

Har start se block badhao jab tak bahar ki counts fit na ho. Sab letters same hon to ye billions of steps hain.

### Optimal

Block tabhi accha hai jab uske bahar har letter zyada se zyada `length / 4` baar aaye. Tab andar ki jagahein kam letters le sakti hain, kyunki total sahi hai. Bahar ki counts rakho. Right end badhao, jisse ek letter bahar se hat jaata hai. Jab tak counts fit hain, block ki length note karo aur left end badhao, jisse ek letter wapas bahar aata hai. Har end zyada se zyada n baar chalta hai.

## Code likho

Input padho, `shortestRewrite` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-duty-roles-bala-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf sabse zyada aane wale letter ko dekhna. Do letters ek saath zyada ho sakte hain.

**Ye mat poochho ki window ke andar kya likhna hai, ye poochho ki bahar kya bacha.**
