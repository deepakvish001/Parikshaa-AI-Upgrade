## Samasya

**Wo gaon gino jinse koi round trip odd number of rides ka hota hai.**

```text
Input   Output
6 7     3
1 2
2 3
3 1
3 4
4 5
5 4
6 1
```

Groups hain {1,2,3}, {4,5} aur {6}. Pehle me length 3 ka loop hai, to uske teeno gaon lucky hain. Doosre me sirf even wapsi hai, aur teesre me koi wapsi nahi.

## Samasya samjho

- Ghar par blue pass ka seedha matlab hai ki rides ki ginti odd hai.
- Walk me gaon aur ropeway dohra sakte ho, to simple loop hona zaroori nahi.
- Do groups ke beech wale ropeways kisi round trip me nahi aate.

> **Note:** Jo shape triangle jaisa dikhta hai, zaroori nahi ki loop ki tarah chadha ja sake. Rang dene se pehle groups me baanto.

## Hal tak pahuncho

### Example 1: ek shortcut wala square

Gaon 1, 2, 3, 4 chaar rides ka loop banate hain, aur ek ropeway 1 se 3 bhi hai. Loop par rang red, blue, red, blue hain. Shortcut red ko red se jodta hai. To 1, 3, 4, 1 teen rides ka walk hai. Gaon 2 se 3, 4, 1 aur phir 3, 4, 1, 2 jao, ye saat rides hain.

**Kyun ye example?** Gaon 2 odd loop par nahi hai, phir bhi lucky hai, kyunki wo raaste me odd loop le sakta hai.

### Brute force

Har gaon se (gaon, rang) states search karo. Ye karib 50000 guna 100000 steps hain, bahut slow.

### Optimal

Round trip ek hi strongly connected group ke andar rehta hai. Group ke ropeways par chalte hue agle gaon ko ulta rang do. Agar andar ka har ropeway alag rang jodta hai, to har ride rang ko map ke saath palatti hai, isliye har wapsi even hai. Agar ek andar ka ropeway `u v` barabar rang jodta hai, to start se `v` tak ke do walks, ek seedha aur ek `u` hokar, parity me alag hain. Dono ko ek hi wapsi ke raaste se band kar sakte hain, to do round trips me se ek odd hai. Group ka koi bhi gaon us loop tak jaakar laut sakta hai aur odd wala chun sakta hai, to poora group lucky hai.

## Code likho

Input padho, `oddHomes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ride-home-in-the-other-colour-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf odd loop wale gaon ginna, ya ropeways ko dono taraf wala maankar rang dena.

**Strongly connected group me do-rang ko todne wali ek edge har vertex ko odd bana deti hai.**
