## Samasya

**Sabse kam swaps batao jinke baad x apni peedhi me sabse right ho.**

```text
Input                                    Output
16                                       2
1 2 3 4 5 -1 -1 6 7 10 -1 8 -1 9 -1 11
8
```

8 se upar jaao: 6 par doosra bachcha nahi. 4 par 7 ka bachcha hai, to swap. 2 par 5 ki branch row tak jaati hai, to swap. 1 par 3 ki branch bahut chhoti hai.

## Samasya samjho

- Swap ek insaan ke dono bachchon ko poori branches ke saath palatta hai.
- Kuch bhi swap karo, x usi peedhi me rehta hai.
- Sirf x ki row ke log matter karte hain.

> **Note:** x ki row ka har insaan x wale raaste se x ke kisi ancestor par alag hota hai.

## Hal tak pahuncho

### Example 1: usi row me ek cousin

`1 2 3 4 -1 -1 5` aur x = 4 lo. 2 par x left child hai aur doosra bachcha nahi, to kuch nahi. 1 par x left side me hai aur 3 ki branch 4 ki row tak jaati hai. 1 par ek swap kaafi hai, jawab 1.

**Kyun ye example?** Ek ancestor par swap chahiye aur doosre par nahi.

### Brute force

x ke ancestors par swaps ka har set aazmao, row dobara banao aur dekho sabse right kaun hai. Har ancestor ke saath sets dugne hote hain, to ye sirf chhote trees par chalta hai.

### Optimal

x ke right wala insaan upar ke raaste par x ke saath hota hai aur phir alag ho jaata hai. Us ancestor par swap poori doosri side ko x ke left me le jaata hai. To har ancestor ko alag se check karo. x right me ho to theek. x left me ho aur doosre bachche ki branch x ki row tak pahunche to swap. Pehle saari heights neeche se upar nikaal lo.

## Code likho

Input padho, `minSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-swaps-to-show-cousin-in-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: x left me hote hi swap kar dena, chahe doosri side itni chhoti ho ki fark na pade.

**Har ancestor apna faisla doosri branch ki height se akela leta hai.**
