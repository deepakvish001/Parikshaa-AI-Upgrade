## Samasya

**Saare gaon aise jodo ki use hue kharche jitne paas ho sakein, phir jitne saste ho sakein.**

```text
Input   Output
4 5     2 15
1 2 1
2 3 5
3 4 6
1 4 7
1 3 4
```

Normal sabse sasta plan 1, 4 aur 6 leta hai, spread 5. 1 wali sadak chhodne par 4, 5, 6 milte hain, spread 2 aur total 15.

## Samasya samjho

- Sirf sach me chuni hui sadkein spread tay karti hain.
- Chhota spread hamesha chhote total ko haraata hai.
- `-1` matlab saari sadkein lekar bhi gaon nahi judte.

> **Note:** Sabse sasta plan aksar sabse barabar wala nahi hota.

## Hal tak pahuncho

### Example 1: ek ajeeb sasti sadak

3 gaon lo, sadkein 1-2 kharcha 1, 1-3 kharcha 10 aur 2-3 kharcha 11. Kharche 1 se plan 1 aur 10: spread 9, total 11. Kharche 10 se plan 10 aur 11: spread 1, total 21. Jawab spread 1, total 21.

**Kyun ye example?** Jawab ka total zyada hai, phir bhi sahi hai, kyunki spread pehle aata hai.

### Brute force

Har do kharchon ki window try karke andar plan banao: O(m³), limits par billion se zyada steps.

### Optimal

Maan lo plan ki sabse sasti sadak `L` ki hai. Tab sirf `L` ya zyada wali sadkein chal sakti hain. Un par saste-pehle greedy sabko sabse chhote possible maximum ke saath jodta hai, aur wahi sabse sasta aisa plan bhi hai. Isliye ek baar sort karo aur har alag `L` try karo, naya disjoint set aage chalate hue. Jab spread best se zyada ho jaaye to us run ko rok do.

## Code likho

Input padho, `evenPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-cost-spread-road-plan-run]]

Time complexity O(m²) hai aur extra space O(n + m) hai.

Aam galti: normal sabse saste plan ka spread lauta dena.

**Sabse chhoti edge fix karo; greedy sabse achhi badi edge dhoondh deta hai.**
