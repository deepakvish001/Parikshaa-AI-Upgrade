## Samasya

**Bahut saare chances q ke liye wo baarish dhoondho jiske neeche bell curves ke weighted mix ka theek q hissa rehta hai.**

```text
Input                        Output
2                            40.000000000
2 1                          40.000000000 50.000010494 29.999989506
1 1
20.0 60.0
10.0 10.0
0.500000
1 3
7
40.0
10.0
0.500000 0.841345 0.158655
```

Pehle case mein 20 aur 60 wali kism ke weights aur chaudai barabar hain. 40 par pehli 0.97725 deti hai aur doosri 0.02275, jinka average 0.5 hai.

## Samasya samjho

- Weights apne sum se divide hone ke baad hi chances bante hain.
- Mark do kism ke beech wahan bhi ho sakta hai jahan shayad hi koi season girta ho.
- Har chance ka apna jawab hai, isliye har ek ko apni range chahiye.

> **Note:** Alarm level, dam ki oonchai aur forecast ki range quantiles hi hain, aur asli data aksar kai groups ka mix hota hai.

## Hal tak pahuncho

### Example 1: weights 1 aur 3 wali do kism

Means 20 aur 60, sds 10, q = 0.5. 40 par chance 0.25 · 0.977 + 0.75 · 0.023 = 0.26 hai: kam, daayein jao. 60 par 0.25 + 0.75 · 0.5 = 0.625 hai: zyada. 50 par 0.25 · 0.999 + 0.75 · 0.159 = 0.369 hai: daayein jao. Mark 50 aur 60 ke beech hai.

**Kyun ye example?** Teen jaanch ne range ko 10 cm tak chhota kar diya, aur kisi formula ki zaroorat nahi padi.

### Brute force

Plain Python mein ek ek chance lene par 40,000 · 45 · 3 calls lagti hain, har ek ke aas paas loop ka kaam.

### Optimal

Har range ko sabse chhote mumkin mark se neeche aur sabse bade se upar shuru karo, means se kuch sd aage. Har round mein saare beech lo, kism aur beech ki table nikaalo, shares se multiply karo aur har range ka ek sira khiskao. 45 rounds ke baad 900 cm ghat kar ek millionth se bahut kam reh jaata hai.

## Code likho

Input padho, `rain_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · k · 45) hai aur extra space O(m · k) hai.

Aam galti: Alag alag kism ke marks ka average lena. Upar ke weights 1 aur 3 par isse 50 milta hai, jahan chance 0.369 hai, 0.5 nahi.

**Badhte function ko solve na kar sako to bhi usse pooch sakte ho: kam hai ya zyada?**
