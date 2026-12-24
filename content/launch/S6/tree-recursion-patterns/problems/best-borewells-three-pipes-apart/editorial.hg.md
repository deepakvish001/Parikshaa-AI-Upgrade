## Samasya

**Kam se kam 3 pipes door points chuno taaki kul litre sabse zyada ho.**

```text
Input               Output
7                   21
10 9 8 7 -1 -1 12
```

9 aur 12 wale points alag sides me 3 pipes door hain, to dono chunkar 21.

## Samasya samjho

- Doori raaste ki pipes ki ginti hai.
- Child 1 pipe door hai; grandchild ya sibling 2.
- Sirf chune points gine jaate hain.

> **Note:** Ek point ke do children takraate hain, chahe unke beech seedhi pipe na ho.

## Hal tak pahuncho

### Example 1: do acche siblings

`1 9 9` lo. Dono 9 2 pipes door hain, to ek hi allowed hai. Top ke saath bhi bahut paas. Best 9 hai.

**Kyun ye example?** Ek chhodkar ek level lene se galat 18 aata.

### Brute force

Points ka har set try karo aur har jodi jaancho. Sets har point par double hote hain, to sirf bahut chhote gaon chalte hain.

### Optimal

Kisi point ke upar sirf ye matter karta hai ki neeche sabse paas ka chuna point kitni door hai: 0, 1, ya 2 ya zyada. Har ek ka best total rakho. `take` dono children ko free state me leta hai. `child` me theek ek child liya gaya hai, aur doosra taken ke alawa kisi bhi state me. `free` har child ko child ya free state me rehne deta hai. Leaf ke liye `child` namumkin hai. Jawab top ke teeno me sabse bada.

## Code likho

Input padho, `mostWater` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-borewells-three-pipes-apa-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: do children ek saath chunna, kyunki sirf parent aur child jaanche.

**State utni chaudi rakho jitna doori ka niyam hai.**
