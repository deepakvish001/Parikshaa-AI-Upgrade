## Samasya

**Aisi cart chalao jo har round `N` random plans aazma kar `H` dhakkon ka plan banati hai, pehla dhakka deti hai aur asli jagah se phir plan banati hai.**

```text
Input           Output
1               0.800000 -0.200000
2 2 1 3 1       0.800000 1.100000
0.5 0.5 1 0 0
1 1
0 0.1
0.8 -0.2
0 0.5
-0.5 -0.5
```

Plan (0.8, -0.2) pehle 0.8 aur phir 1.0 par pahunchta hai, isliye sabse sasta hai. Ek second baad cart abhi bhi ludhak rahi hai, aur ab -0.2 se brake lagana sabse achha hai.

## Samasya samjho

- Search pichhle plan ko ek dhakka khiska kar shuru hoti hai, phailaav phir se bada.
- `draws` har second mein wahi hain; plans isliye alag hain kyunki `mean` aur shuruaat alag hain.
- `gust` sirf asli cart ko lagta hai.

> **Note:** Ek ek dhakke ka plan sasta lagta hai par door ka nahi dekhta: cart tez pahunchti hai aur ruk nahi paati.

## Hal tak pahuncho

### Example 1: cart jise rukna hai

Jagah 0, speed 0, grip 1, har second mein goal 1, dhakkon ka koi kharch nahi. Plan (1, 0) 1 par aur phir 2 par pahunchta hai: cost 1. Plan (1, -1) 1 par pahunch kar wahin rehta hai: cost 0. Dono ki shuruaat ek jaisi hai, par sirf doosra plan agle second ko brake se shuru karwata hai.

**Kyun ye example?** Plan ka ant hi batata hai ki kaunsi shuruaat achhi hai.

### Brute force

Python loops mein ek ke baad ek plan. 400 seconds aur 80,000 draws par 32 million model steps hote hain, aur unmein kai second lagte hain.

### Optimal

Saare plans ki jagah, speed aur cost `N` lambai ke arrays mein rakho aur loop sirf `H` dhakkon par chalao. Stable sort batata hai ki kaunse plans rakhne hain, aur har dhakke ka mean aur phailaav unhi rows par lo.

## Code likho

Input padho, `follow_runner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T I N H) hai aur extra space O(N H) hai.

Aam galti: Sochi hui jagah se aage badhna. Asli jagah dekhe bina hawa judti jaati hai aur cart door chali jaati hai.

**Door tak plan karo, ek kadam chalo, phir dekho.**
