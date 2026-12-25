## Samasya

**Har crew ko doosre island par bhejo, har island par ek crew, sabse kam total doori me.**

```text
Input    Output
4        4
1 2 1
2 3 10
3 4 1
```

Island 1 aur 2 badalte hain, aur 3 aur 4 bhi. Kharcha `1 + 1 + 1 + 1 = 4` hai, aur 10 length wala channel khaali rehta hai.

## Samasya samjho

- Har channel `u v w` ke roop me diya hai, aur sab milkar tree banate hain.
- Jawab sirf doori hai, ye plan nahi ki kaun kahan jaayega.
- Jawab 32 bits se bada ho sakta hai.

> **Note:** Ek hi channel kai crews paar kar sakti hain. Fuel har crew ka alag gina jaata hai.

## Hal tak pahuncho

### Example 1: beech wala island aur teen padosi

Island 2, islands 1, 3 aur 4 se 2, 3 aur 4 length se juda hai. Island 1, 3 aur 4 sirf apne channel se nikal sakte hain, to teeno use honge. Chaaron crews ko star me ghumao to har channel theek do baar paar hota hai, total 18.

**Kyun ye example?** Isme proof ke dono hisse dikhte hain: kaunse channels majboori hain, aur star lower bound tak kaise pahunchta hai.

### Brute force

Crews ko islands dene ke saare tareeke try karo jisme koi ghar par na rahe, aur doori jodo. Ye n factorial kaam hai, das islands ke baad na-mumkin.

### Optimal

Island `x` ki crew ko nikalna hai, to `x` ka koi channel paar hoga. Kisi channel ko dono taraf barabar crews paar karti hain, kyunki dono sides par ginti wahi rehti hai. To used channel ka kharcha kam se kam `2w` hai, aur used channels har island ko chhuate hain. Sabse sasta aisa set stars me toot jaata hai, aur ek star me crews circle me ghoom sakti hain, har channel theek do baar. Matlab bound mil jaata hai. Ab tree DP: har island ke liye child channel se chhue jaane ka kharcha, aur parent channel ka intezaar karne ka kharcha rakho.

## Code likho

Input padho, `minFuel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-crew-sleeps-on-another-i-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har island ko apna sabse sasta channel lene dena. Do padosi alag-alag channel chun sakte hain jabki ek shared channel kaafi tha.

**Tree par permutation ka sawaal aksar ban jaata hai: kaunse edges use karne hi padenge.**
