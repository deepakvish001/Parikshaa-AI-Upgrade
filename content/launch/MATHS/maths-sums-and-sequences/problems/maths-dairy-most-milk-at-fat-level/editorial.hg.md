## Samasya

**Tanki me zyada se zyada poore litre bharo, jab tak average fat kam se kam `t` rahe.**

```text
Input   Output
4 10    17
10 7
5 14
6 8
4 10
```

`t = 10` par fat 14 wala can 20 ka spare banata hai. Fat 10 wala muft hai, fat 8 wala 12 kharch karta hai, aur bacha 8 fat 7 ke 2 litre khareedta hai.

## Samasya samjho

- Average weighted hai: har can utna ginta hai jitne litre usse liye.
- Sirf poore litre, isliye aakhri can ka kuch hissa lag sakta hai.
- Million litre wale 100000 cans par jawab 32 bits se bada ho jaata hai.

> **Note:** Average khud mat nikalo. Tanki ke saare litres par `fat - t` ka sum rakho; jab tak wo negative nahi, tanki paas hai.

## Hal tak pahuncho

### Example 1: ek rich can aur do kamzor

`t = 50` aur cans (4 litre, 80), (10, 40), (10, 20) lo. Pehla 120 spare deta hai. Fat 40 wala har litre 10 leta hai, kul 100, bacha 20. Fat 20 wala har litre 30 leta hai, to ek bhi nahi aata. Kul 14.

**Kyun ye example?** Isse order dikhta hai: jis can ka har litre kam kharch karta hai wo pehle, chahe doosra chhota ho.

### Brute force

Har litre ki list banao, zyada fat pehle, aur sabse lamba prefix jo paas ho use rakho. 10^11 litre to store bhi nahi ho sakte.

### Optimal

Tanki paas tab hai jab uske litres par `fat - t` ka sum kam se kam 0 ho. `fat >= t` wale litre madad karte hain, to sab lo. Baaki me zyada fat wala litre kam spare kharch karta hai, isliye tanki ke kam fat wale litre ko bahar ke zyada fat wale se badalna kabhi nuksaan nahi karta. To cans ko sabse rich se sabse leaner tak dekho, jab tak spare negative na ho poore can lo, phir agle se `spare // (t - fat)` litre lo aur ruko. Sort karke `O(n log n)`; fat ki sirf 101 values hain, to buckets bhi chalte hain.

## Code likho

Input padho, `mostMilk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-dairy-most-milk-at-fat-l-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: kamzor cans ko litre ya total kharche se order karna, har litre ke kharche se nahi.

**Weighted average ki limit me surplus rakho aur use wahan kharch karo jahan har unit sasti ho.**
