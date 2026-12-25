## Samasya

**Har k ke liye sabse kam nuksaan batao, jab zyada se zyada k chakkar lagein aur har chakkar pedon ke ek bina toote stretch par ek ek tokri rakhe.**

```text
Input         Output
6 4           32
0 3 3 4 1 0   19
4 1 6 6 2 3   6
1 2 3 5       0
```

Chaar heights ke gains 15, 13, 13 aur 6 hain. Nuksaan 47 se shuru hota hai, to 1, 2, 3 aur 5 chakkar ke baad 32, 19, 6 aur 0 bachta hai.

## Samasya samjho

- Plan matlab heights `x[i]` ki list; upar ke har kadam ke liye ek chakkar chahiye.
- Plan ke chakkar height 1, height 2 waghera ke alag stretches ki ginti ka jod hain.
- Saste ped par ek extra tokri ek chakkar bacha sakti hai.

> **Note:** Do heights ke best sets hamesha ek ke andar ek chune ja sakte hain, kyunki jo ped kisi height par accha hai wo har neeche wali height par bhi accha hai.

## Hal tak pahuncho

### Example 1: ek sasta gap

Zaroorat 1, 0, 1 aur weights 5, 2, 5. Do stretches ka gain 5 + 5 = 10 hai. Ek stretch kam karne ke liye side chhodo (5 ka loss) ya gap bharo (2 ka loss). To ek stretch ka gain 8 hai, aur gains 8 aur 2 hain.

**Kyun ye example?** Pehla gain ek merge hua run hai, shuru wale runs me se koi nahi.

### Brute force

Ped, tokri aur chakkar par table. Lakhon chakkar aur 20000 pedon ke saath ye bahut slow hai.

### Optimal

Ek height lo. Jin pedon ki zaroorat kaafi hai wo `+w`, baaki `-w`; ek jaise sign wale jod kar runs banao. Saare positive runs se shuru karo aur baar baar sabse chhote size ka run hatao: positive run chhoot jaata hai, andar ka gap bhar jaata hai, aur uske padosi merge ho jaate hain. Losses badhte hi hain, isliye ulta padho to ghatte hue gains hain. Chakkar kisi bhi height par ja sakte hain, isliye saare gains ek saath sort karo. k ka jawab shuru ka nuksaan minus sabse bade k gains hai.

## Code likho

Input padho, `leastLosses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:compost-trips-orchard-row-run]]

Time complexity O(n · H · log(n · H) + q) hai aur extra space O(n · H) hai.

Aam galti: chhode hue end run ke bagal ka gap heap me rehne dena. Use bharne se kuch nahi judta.

**Heights me todo, har hissa concave banao, phir ek sort har k ka jawab deta hai.**
