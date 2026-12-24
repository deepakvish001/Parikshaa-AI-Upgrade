## Samasya

**`t` total wale cans ke sets me se wo batao jiske sorted can numbers dictionary order me sabse pehle aayen.**

```text
Input         Output
6 20          3
9 6 7 5 2 4   1 2 4
```

Cans me 9, 6, 7, 5, 2 aur 4 litre hain aur 20 chahiye. Jawab 1 2 4 hai, yaani 9 + 6 + 5.

## Samasya samjho

- Can poora lagta hai aur zyada se zyada ek baar.
- Order can numbers compare karta hai, litre nahi.
- Kam cans lena goal nahi hai.

> **Note:** Har can me kam se kam 1 litre hai, to total `t` hote hi aur can nahi jud sakta. Isliye koi list doosri ka prefix nahi hoti.

## Hal tak pahuncho

### Example 1: aisa case jahan pehla fit hone wala can phasa deta hai

Cans 5, 4, 4 aur t = 8. Can 1 fit hota hai, par baad wale cans 3 nahi bana sakte, to chhodo. Can 2 fit hai aur can 3 baaki 4 bana sakta hai, to lo. Phir can 3 lo. Jawab 2 3.

**Kyun ye example?** Isse dikhta hai ki sirf fit hona kaafi nahi: baaki bhi banna chahiye.

### Brute force

Sets ko dictionary order me try karo aur pehle `t` wale par ruko. Koi set kaam na kare to ye saare 2^200 sets dekhta hai.

### Optimal

Pehla number jitna chhota ho utna achha, to can 1 tab lo jab use rakhne wala koi set kaam kare, yaani baad wale cans `t - v[1]` bana saken. Phir chhote target ke saath can 2 par wahi faisla. Ye sawaal jaldi poochne ke liye aakhri can se pehle tak reachable totals bharo aur har row rakho. Phir ek forward walk list bana deta hai.

## Code likho

Input padho, `pickCans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dairy-tanker-earliest-cans-fir-run]]

Time complexity O(n · t) hai aur extra space O(n · t) bits hai.

Aam galti: totals ki sirf ek row rakhna. Tab pata nahi rehta ki baad me kaun se cans hain, aur list nahi ban sakti.

**Order me pehla jawab chahiye to reachability peeche se banao aur faisla aage se lo.**
