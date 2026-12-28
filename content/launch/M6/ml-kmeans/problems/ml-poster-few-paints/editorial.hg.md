## Samasya

**`k` paints aise chuno ki har pixel se uske sabse paas wale paint tak ki mean squared distance chhoti ho.**

```text
Input                               Output
1                                   200.0000 52.0000 50.0000
1 4 2                               12.0000 0.0000 0.0000
10 0 0 14 0 0 200 50 50 200 54 50
```

Colours ke do jode bante hain, aur har jode ka beech apne dono pixels se 2 door hai.

## Samasya samjho

- Paint apne pixels ka mean hai, isliye wo aksar image ka koi colour nahi hota.
- Barabar pixels ko ek baar weight ke saath gin sakte hain, isse kaam kam hota hai.
- Bar ek dhyaan wale error ka 1.3 guna hai: paints alag ho sakte hain, quality nahi.

> **Note:** Image `uint8` mein aati hai. Aise do numbers ghatane par value ghoom jaati hai, 5 minus 250 ban jaata hai 11. Pehle pixels ko float banao.

## Hal tak pahuncho

### Example 1: sirf ek brightness

Pixels 0, 100 aur 240, 2 paints. 0 aur 100 se shuru karne par rounds paints 0 aur 170 par rukte hain, squared error 70 * 70 * 2 = 9,800. 100 aur 240 se shuru karne par 50 aur 240 par, 50 * 50 * 2 = 5,000. Doosri shuruaat jeetti hai.

**Kyun ye example?** Dono runs apne aap rukte hain, phir bhi alag error par, isliye rukna achhe jawab ka saboot nahi hai.

### Brute force

`k` colours ke har set se shuruaat karo. 5,000 colours aur 8 paints wali photo mein 10^24 se zyada sets hain, isliye ye sirf chhoti images par chalta hai.

### Optimal

Starting paints ek ek karke nikaalo, sabse paas wale paint se squared distance ko chance maan kar. Phir "sabse paas wala paint, mean" tab tak dohrao jab tak kuch na badle. Fixed seed ke saath ise kareeb bees baar karo aur sabse chhota error rakho.

## Code likho

Input padho, `pick_paints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(tries rounds m k) hai aur extra space O(m k) hai.

Aam galti: Pehle `k` pixels se shuru karna. Wo zyada tar background hote hain, isliye kai paints ek hi colour par baith jaate hain aur chhote bright hisse ko koi nahi milta.

**k-means ek rukne ki jagah dhoondta hai, aur achhi shuruaat ke saath kuch koshishein use achhi jagah banati hain.**
