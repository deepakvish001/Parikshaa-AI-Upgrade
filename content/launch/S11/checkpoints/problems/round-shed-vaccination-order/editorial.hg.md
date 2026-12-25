## Samasya

**Gaayon ka kram aisa chuno ki ghabrane wale extra ke saath total samay sabse kam ho.**

```text
Input   Output
4       33
5 2 7
4 1 9
6 8 4
3 3 6
```

Chaar gaayon ko apne aap 18 minute lagte hain. Saste extra 1, 8, 3 aur 2 hain, lekin saath me wo "pehle" ka ek gola maangte hain. Sabse sasta badlav 1 ka hai, to jawab 33 hai.

## Samasya samjho

- Do padosiyon ke beech theek ek extra lagta hai: jo gaay baad me aati hai uska.
- Isliye `n` jodiyon me bas har ek ki disha matter karti hai.
- Dishaon ka koi set kisi kram se tabhi nibhta hai jab usme koi gola na ho.

> **Note:** Ring par gole sirf do hain, jo poora chakkar lagate hain.

## Hal tak pahuncho

### Example 1: ek tie kaam bacha deta hai

Teen gaayein lo jinki jodiyon par (2 ya 5), (3 ya 6) aur (4 ya 4) lagta hai. Saste side 2, 3 aur 4 hain. Teesri jodi dono taraf barabar hai, to use baaki do ke ulta rakho. Koi gola nahi banta aur extra 9 hain.

**Kyun ye example?** Tie ko muft me ulta kar sakte hain, isliye gola tabhi paisa maangta hai jab har jodi strictly ek hi disha chahti ho.

### Brute force

Har kram aazmao. 15 gaayon ke hi 10^12 se zyada kram hote hain.

### Optimal

Saare aam samay jodo. Har jodi ke do extra me se chhota jodo. Dekho ki kya har jodi clockwise strictly sasti hai, ya har jodi doosri taraf strictly sasti hai. Aisa ho to ek jodi ulti karni padegi, to sabse chhota antar jodo. Baaki har disha-set me koi gola nahi hota, aur use nibhane wala kram hamesha milta hai.

## Code likho

Input padho, `leastMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-shed-vaccination-order-run]]

Time complexity O(n) hai aur extra space O(1) extra hai.

Aam galti: Gole ko bhool jaana, ya uski sirf ek disha check karna.

**Pehle socho ki har jodi kya chunna chahti hai, phir pucho ki kaun se chunaav saath mumkin hain.**
