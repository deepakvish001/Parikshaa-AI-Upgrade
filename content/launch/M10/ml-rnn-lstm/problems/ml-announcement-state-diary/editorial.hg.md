## Samasya

**Har announcement ke har word ke baad network ki state nikalo.**

```text
Input     Output
1         0.761594
1 3 1 1   0.363399
1.0       0.179726
0.0
0.0
0.0
1.0
0.5
0.0
```

Pehla word 0.761594 deta hai; uske baad sirf purani state bachti hai, jo har baar aadhi hokar tanh se guzarti hai.

## Samasya samjho

- `X` aur jawab ke axes hain announcement, time, number.
- Har announcement `h0` ki apni row se shuru hoti hai.
- Jawab mein `T` states hain, kyunki `h0` usme nahi hai.

> **Note:** Sentence lamba ho to network bada nahi hota. Teen words hon ya teen sau, wahi `W`, `U` aur `b` dobara use hote hain.

## Hal tak pahuncho

### Example 1: haath se do steps

State mein ek number, `W` = 1, `U` = -1, bias nahi, `h0` = 0. Words 0.5 aur 0.5. Pehli state tanh(0.5) = 0.4621 hai. Doosri tanh(0.5 - 0.4621) = 0.0379 hai. Wahi word do alag states chhodta hai.

**Kyun ye example?** Isse dikhta hai ki state beete hue words par bhi tiki hai, sirf abhi ke word par nahi.

### Brute force

Ek baar mein ek announcement lo aur har number loops se nikalo. Sahi hai, par tab Python khud `n` guna `T` steps chalata hai.

### Optimal

Ek time ki states ko pichhle time ki states chahiye, isliye time ka loop rahega hi. Uske andar `X[:, t]` mein sab announcements ke words hain, aur ek line sab states badal deti hai. Nayi state ko beech wale axis par, jagah `t` par rakho.

## Code likho

Input padho, `state_diary` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n T k (d + k)) hai aur extra space O(n T k) hai.

Aam galti: State ko badalne se pehle likh dena. Tab diary `h0` se shuru hoti hai aur aakhri state kho jaati hai.

**Loop time par chalao, batch par kabhi nahi, aur har state saath saath rakhte jao.**
