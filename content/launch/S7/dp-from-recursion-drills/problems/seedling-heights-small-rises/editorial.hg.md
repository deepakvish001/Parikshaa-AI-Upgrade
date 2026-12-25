## Samasya

**Zyada se zyada din rakho taaki har rakhi height 1 se d tak badhe.**

```text
Input         Output
6 2           4
4 9 5 7 1 8
```

Readings 4, 5, 7 aur 8 me badhotri 1, 2 aur 1 hai, sab 2 ke andar.

## Samasya samjho

- Dinon ka kram badal nahi sakte.
- Har rakhi height pichhli se strictly badi hai.
- Do rakhe dinon ke beech badhotri d se zyada nahi, chahe beech me din chhode hon.

> **Note:** State: aakhri rakha din. Transition: usse pehle wala rakha din chuno. Base case: akele din ki lambai 1.

## Hal tak pahuncho

### Example 1: beech me ek chhalaang

Heights 2, 3, 9, 4 lo aur d = 2. Din 1 ki lambai 1. Din 2, din 1 ke baad aata hai, to 2. Din 3 ki height 9 kisi ke baad nahi aa sakti, to 1. Din 4 ki height 4, din 2 ke baad aati hai, to 3.

**Kyun ye example?** Lambi reading se dikhta hai ki badi value wala din list me madad na bhi kare.

### Brute force

Har din rakho ya chhodo. 2000 dinon par itni lists try karna namumkin hai.

### Optimal

len[i] ko din i par khatam hone wali sabse lambi allowed list maano. Har pehle din j ko dekho. Agar h[i] − h[j] kam se kam 1 aur zyada se zyada d hai, to din i, din j ke baad aa sakta hai, aur len[j] + 1 milta hai. Sabse bada lo. List kisi bhi din khatam ho sakti hai, to jawab sabhi i ka maximum hai. Ye lagbhag bees lakh checks hain.

## Code likho

Input padho, `longestGrowth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seedling-heights-small-rises-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: sirf aakhri din ka len lautana, ya aam longest rising list lagakar d bhool jaana.

**Aakhri element fix karo, phir poocho ki usse pehle kya aa sakta hai.**
