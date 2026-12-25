## Samasya

**Khoontiyan aise khiskao ki har step `lo` aur `hi` ke beech ho, sabse kam kharche me.**

```text
Input       Output
4 1 2 3 1   6
5 2 6 5
```

Heights 1, 2, 4 aur 5 ke steps 1, 2 aur 1 hain. Sirf neeche ki moves chahiye, 4 aur 2 millimetre, kharcha 6.

## Samasya samjho

- Pehli khoonti kahin bhi ja sakti hai.
- Upar aur neeche ke daam alag hain.
- Height negative ho sakti hai aur kharche ko 64 bits chahiye.

> **Note:** Left se right theek karte jaana galat hai, kyunki baad wali khoonti ki wajah se pehli wali ko hilana sasta pad sakta hai.

## Hal tak pahuncho

### Example 1: do khoontiyan jo barabar honi chahiye

Heights 0 aur 4 lo, step theek 0, `up` = 1, `down` = 3. Khoonti 1 ke baad cost curve 0 par ek V hai. Khoonti 2, 4 par ek V jodti hai. Pehli ko 4 tak upar le jaana 4 ka, doosri ko neeche laana 12 ka, to sabse neecha point 4 par hai.

**Kyun ye example?** Sasti direction tay karti hai ki jodi kahan milegi.

### Brute force

Maujooda khoonti ki har height ka best kharcha rakho. Lakhon millimetre aur 100000 khoontiyon par ye na-mumkin hai.

### Optimal

Maan lo `f(h)` best kharcha hai jab maujooda khoonti `h` par ho. Ye convex hai. `lo` se `hi` tak ka step iski sabse neechi value wahi rakhta hai, girne wale hisse ko `lo` se aur chadhne wale ko `hi` se khiskata hai. Isliye slope badalne wale points do heaps me rakho, har heap par ek shared shift. Agli khoonti `-down` aur `up` slope wala V jodti hai. Jo point nayi height ke galat side par ho, utna weight doosre heap me le jao aur answer me weight guna doori jodo. Weights ki wajah se har khoonti ke thode hi heap entries bante hain.

## Code likho

Input padho, `cheapestFix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:goldsmith-peg-wall-steps-run]]

Time complexity O(n · w · log n), w is the larger of up and down hai aur extra space O(n) hai.

Aam galti: dono sides ko ek hi amount se khiskana, ya poora naya weight rakhne se pehle loop rok dena.

**Convex cost aur window wala step, yaani do heaps aur do shifts.**
