## Samasya

**Tree me do sairon ke padhe aksharon ki common shuruaat ki length batao.**

```text
Input     Output
5 2       2
banan     0
1 2 2 4
4 1 2 5
1 4 3 5
```

`aab` aur `aan` me `aa` common hai, to 2. `baa` aur `naan` shuru me hi alag hain, to 0.

## Samasya samjho

- Har sair ka ek sabse ooncha nukkad hota hai, jahan wo upar se neeche mudti hai.
- Jawab 0 se chhoti sair ki length tak hota hai.
- Akshar nukkad par hain, isliye mod wala nukkad ek hi baar padha jaata hai.

> **Note:** Sair seedha neeche jaata path nahi hai, isliye ek saada prefix hash kaafi nahi.

## Hal tak pahuncho

### Example 1: mudne wali ek sair

Nukkad 3 aur 5 dono 2 ke neeche hain, boards 2 = `t`, 3 = `s`, 5 = `p`. Sair 3 se 5 `stp` padhti hai: upar wala aadha `st`, neeche wala `p`.

**Kyun ye example?** Isse dikhta hai ki mod wala nukkad sirf ek aadhe me aata hai.

### Brute force

Dono sair likho aur milao. 80000 nukkad ki seedhi gali aur 10000 sawaal me ye karib 800 million steps hai.

### Optimal

Corner 1 se har nukkad par do hash rakho: raasta neeche ki taraf padha, aur wahi upar ki taraf, jisme akshar guna base ki depth wali power. Sair ka upar wala aadha upward hashes ka farak hai, base ki power se bhaag karke. Neeche wala aadha downward hashes ka farak hai. Pehle aadhe ko doosre ki length se shift karke jodo. Pehle m aksharon ke liye bas m kadam aage wala nukkad chahiye, jo heavy chains se milta hai. m par binary search karke dono hash milao.

## Code likho

Input padho, `commonReading` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bazaar-lane-walks-common-readi-run]]

Time complexity O(n + q log² n) hai aur extra space O(n) hai.

Aam galti: mod wala nukkad do baar padhna, ya bina shift ke aadhe jodna.

**Tree path ek upar wali aur ek neeche wali string hai; dono disha ke hash rakho.**
