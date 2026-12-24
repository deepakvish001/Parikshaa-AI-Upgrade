## Samasya

**Tay repair kram follow karo aur ruk jao jab kam se kam `P` gaon-pairs jud jaayein.**

```text
Input   Output
5 5 7   4 13
1 2 3
3 4 1
2 3 5
4 5 4
1 5 8
```

Repairs ke kharche 1, 3, 4 aur 5 hain. Linked pairs 1, 2, 4 aur 10 hote hain. Chauthi repair pehli baar 7 paar karti hai, to 4 sadkein aur 13 rupaye.

## Samasya samjho

- Do gaon ke beech koi bhi raasta ho to pair gina jaata hai.
- Chhodi hui sadkon ka paisa nahi lagta aur wo gini nahi jaati.
- Pairs ki ginti badi ho sakti hai, 64 bits lo.

> **Note:** Barabar kharche me sadak ke number kram tay karte hain, aur isse repairs ki ginti badal sakti hai.

## Hal tak pahuncho

### Example 1: do groups jo der se milte hain

6 gaon aur P = 7 lo. Repairs 1-2, phir 3-4, phir 5-6 jodti hain, har ek 1 pair deti hai: 3 pairs. Phir 2-3 sadak size 2 ke do groups jodti hai aur 4 pairs deti hai, total 7. To 4 repairs ke baad ruko.

**Kyun ye example?** Aakhri sadak pehle walon se kahin zyada pairs deti hai, kyunki wo do bade groups jodti hai.

### Brute force

Har repair ke baad group ka label badlo aur saare sizes se pairs gino: har repair O(n), kul O(n · m).

### Optimal

Sadkon ka kram tay hai, bas pair ginti sambhalni hai. Merge se pehle `a` aur `b` size ke groups ke apne andar ke pairs hain. Merge ke baad ek ka har gaon doosre ke har gaon tak pahunchta hai: theek `a * b` naye pairs. Disjoint set me size pehle se hota hai, to har repair par ginti turant badhti hai. `P` tak pahunchte hi lauta do.

## Code likho

Input padho, `repairUntil` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spend-until-enough-village-pai-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: merge hue group ke saare pairs jod dena, jisse purane pairs dobara gine jaate hain.

**a aur b size ka merge a guna b naye pairs banata hai.**
