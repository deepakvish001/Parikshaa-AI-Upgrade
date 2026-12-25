## Samasya

**Dhuaan ke saath neeche ki sabse zyada pull wali cave tak jao, jabki pulls raaston aur poore hisson me badalte hain.**

```text
Input         Output
6 6           5
1 1 2 2 3     4
5 4 4 2 3 1   6
3 1           5
1 4 6 2
3 1
2 3 1
3 1
3 5
```

Caves 2 aur 3 dono 4 par barabar hain, to dhuaan 2 me aur phir 5 me jaata hai. Raaste ke badlaav ke baad cave 4 cave 5 se jeetti hai. 3 ke neeche ke badlaav ke baad cave 3 cave 2 se jeetti hai aur dhuaan 6 me rukta hai.

## Samasya samjho

- Dhuaan sirf ek hi cave se khodi gayi caves ki tulna karta hai.
- Barabari me chhota number jeetta hai.
- Jis cave me stick jalti hai, uska pull matter nahi karta.

> **Note:** Exact pulls ki zaroorat kabhi nahi, sirf ek cave se khodi gayi caves ke beech ka antar chahiye.

## Hal tak pahuncho

### Example 1: ek line aur do side caves

Line 1, 2, 3 hai. Side cave 4 cave 1 par lagi hai aur side cave 5 cave 2 par. Leads cave 1 par 2 aur cave 2 par 1 hain. Raaste 3, 2, 5 ko -1 milta hai. Caves 3 aur 5 dono 1 khoti hain, to 2 ki lead 1 hi rehti hai. Cave 2 bhi 1 khoti hai, to 1 ki lead 1 ho jaati hai.

**Kyun ye example?** Raaste ki sabse upar wali cave ki tulna raaste ke bahar ki cave se hoti hai. Ye lead bhoolna aasaan hai.

### Brute force

Cave by cave badlo aur chalo. Line me 60000 caves aur 30000 lines ho to ye karib 1.8 billion steps hain.

### Optimal

Mine ko heavy chains me kaato. Har chain cave ke liye agli chain cave ki lead best side cave ke upar store karo. Raasta O(log n) chains chhoota hai: har ek me leads ki ek range me jodta hai aur har switch par ek side cave badalta hai. `v` ke neeche wala hissa sirf `v` ki apni tulna badalta hai. Dhuaan chain par pehli negative lead tak jaata hai, phir best side cave me ghusta hai. Ye O(log n) baar hota hai. Barabari ke liye `pull * (n + 1) - number` ki tulna karo.

## Code likho

Input padho, `smokeStops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smoke-follows-the-strongest-pu-run]]

Time complexity O(n + q · log² n) hai aur extra space O(n) hai.

Aam galti: sirf raaste ke andar ki leads me jodna aur sabse upar wali cave ke theek upar ki lead chhod dena.

**Rivals ke beech ka antar store karo, to poore hisse ka badlaav unme se sirf ek ko chhoota hai.**
