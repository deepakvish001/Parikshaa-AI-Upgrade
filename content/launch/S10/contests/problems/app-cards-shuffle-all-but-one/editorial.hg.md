## Samasya

**T tak pehli raat batao jab kam se kam k - 1 nazar wale cards apne chahe slots me hon.**

```text
Input       Output
5 3 10      2
2 3 1 5 4
1 3
4 1
2 1
```

Card 2 kabhi nahi pahunch sakta, to wahi chhoda jaata hai. Baaki do aisa t maangte hain jise 3 se bhaag dene par 2 bache, aur pehli aisi raat 2 hai.

## Samasya samjho

- Card permutation ke apne cycle ke andar hi rehta hai.
- Doosre cycle ka slot kabhi nahi milta.
- Joda hua period 64 bits se bahut bada ho sakta hai.

> **Note:** Ek cycle ke cards bhi aapas me takra sakte hain: tab wo kabhi saath jagah par nahi hote.

## Hal tak pahuncho

### Example 1: length 3 aur 4 ke cycles

Ek card ko t = 2 plus 3 ka multiple chahiye, doosre ko t = 1 plus 4 ka multiple. Saath me: 5, phir har 12 raat. Teesra card jise even t chahiye, raat 5 se takrata hai, to doosra card chhodne par raat 2 milti hai.

**Kyun ye example?** Chhodne wala card hamesha pehla takraane wala nahi hota.

### Brute force

Raat dar raat shuffle karo. T 10^18 tak hai.

### Optimal

Length L ke cycle me position s wala card position w par un raaton t me hota hai jinka remainder mod L me w - s hai. Do aisi conditions extended Euclid se jodo; wo tabhi mel khaati hain jab remainders gcd ke mod me barabar hon. Joda hua nateeja (pehli raat, period) rakho. Period T se bada ho jaaye to sirf wahi ek raat maayne rakhti hai, aage ke cards usi par check hote hain, aur kuch overflow nahi hota. Saare prefixes aur suffixes jodo; har card ke aas paas ke prefix aur suffix ko jodo, aur sabse chhoti raat lo.

## Code likho

Input padho, `firstNight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:app-cards-shuffle-all-but-one-run]]

Time complexity O(n + k log T) hai aur extra space O(n + k) hai.

Aam galti: periods ko 64 bits me guna karna, ya period T se bada hote hi -1 bolna.

**Period ko limit par cap karo, aur ek item ko prefix aur suffix se chhodo.**
