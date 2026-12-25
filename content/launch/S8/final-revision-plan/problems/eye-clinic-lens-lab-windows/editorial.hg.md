## Samasya

**Har order ki window ke andar, din me m ki seema ke saath, zyada se zyada lens banao.**

```text
Input   Output
6 2     5
1 1
1 1
1 1
1 2
2 2
2 3
```

Teen orders ko din 1 par hi banna hai aur sirf do aate hain. Baaki teeno ko din 2 aur 3 par lens mil jaata hai.

## Samasya samjho

- Window ke dono sire allowed din hain.
- Ek lens ek din ki `m` jagahon me se ek leta hai.
- Order chhodna allowed hai.

> **Note:** Din ek billion tak hain, to zyada tar khaali hain aur unhe ek ek karke nahi ghoomna.

## Hal tak pahuncho

### Example 1: aaj jaane wala patient

m = 1 aur orders (1,3), (1,1), (2,2) lo. Din 1 par pehle do wait karte hain, aur (1,1) pehle banta hai. Din 2 par (2,2), (1,3) se pehle. Din 3 par (1,3) banta hai. Teeno aa gaye.

**Kyun ye example?** Lachile order ko pehle banate to baaki me se ek chhoot jaata.

### Brute force

Orders ka har set try karo aur dekho fit hota hai ya nahi. Ye 2 ki power n sets hain.

### Optimal

Aaj ban sakne wale orders me jiska aakhri din sabse paas hai, uske paas sabse kam mauke hain, to use pehle lene se kuch nahi khota. Pehle din se sort karo. Har din naye khule orders ke aakhri din min-heap me daalo, phir m tak valid pop karo aur expired phenk do. Heap khaali ho to seedha agle pehle din par koodo. Har order heap me ek baar aata aur jaata hai.

## Code likho

Input padho, `mostOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:eye-clinic-lens-lab-windows-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: glass aane ke order me serve karna, ya aakhri din ko band maan lena.

**Deadline aur ek-unit jobs ho to sabse urgent pehle karo.**
