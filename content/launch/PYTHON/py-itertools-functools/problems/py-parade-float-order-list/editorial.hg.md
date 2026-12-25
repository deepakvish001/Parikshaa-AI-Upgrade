## Samasya

**Koi ban na todne wale har alag parade order ko kaise list karein?**

```text
Input   Output
bab     1
1       bba
ab
```

Floats `bab` ke teen alag orders hain. `abb` aur `bab` dono `a` ko `b` ke theek pehle rakhte hain, to sirf `bba` bachta hai.

## Samasya samjho

- Ek type ke floats ek jaise hain, isliye line-up sirf uski string hai.
- Pair sirf ek taraf ban karta hai, aur sirf paas walon ke beech.

> **Note:** barabar length wali strings ka order letters ke tuples ko `sorted` karne se wahi milta hai.

## Hal tak pahuncho

### Example 1: do ek jaise floats

`xxy` lo aur ban `yx`. `permutations` chhe tuples deta hai, par alag strings sirf teen hain: `xxy`, `xyx`, `yxx`. Aakhri do mein `yx` hai, to answer sirf `xxy` hai.

**Kyun ye example?** repeat hua letter batata hai ki set kyun chahiye, aur ban batata hai ki direction matter karti hai.

### Brute force

Bache hue counts se ek ek letter jod kar string banao, letters order mein try karo aur banned pair par wahin ruk jao. Repeats nahi bante, par apna recursive function likhna padta hai.

### Optimal

`permutations(floats)` positions ka har order deta hai, zyada se zyada `8! = 40320`. Set har ek ki ek copy rakhta hai, aur `sorted` alphabetical order deta hai. Har ek par `zip(line, line[1:])` paas wale pairs dikhata hai; jab koi pair banned set mein na ho to line rakho.

## Code likho

Input padho, `parade_orders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n! * n) hai aur extra space O(n!) hai.

Aam galti: set bhool jaana, jisse `aab` jaise input mein har line-up do ya zyada baar print hota hai.

**`permutations` positions ginta hai, values nahi.**
