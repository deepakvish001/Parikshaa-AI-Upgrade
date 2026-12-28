## Samasya

**Us cut ki khoj ko theek karo jiske do groups ka mix, har jar ko ginkar, sabse chhota ho.**

```text
Input       Output
2           0 3.500000 0.266667
5 1 2       -1 0.000000 0.444444
1.00
2.00
3.00
4.00
5.00
1 0 1 0 0
3 1 2
4.00
4.00
4.00
0 1 1
```

Toote program ko 1.5 wala cut pasand hai, kyunki ek akeli jar ka mix 0 hai. Us cut ka sahi score 0.3 hai, jabki 3.5 par 0.266667 milta hai.

## Samasya samjho

- Chhota score achha hai, aur 0 ka matlab hai ki dono groups mein ek ek kind hi hai.
- `h` do alag values ke theek beech mein hota hai.
- Cut mumkin na ho to saari jars ka mix return hota hai.

> **Note:** Dono galtiyan ek hi taraf dhakelti hain, aise cuts ki taraf jo saaf dikhte hain par hain nahi. Ek ko theek karne par bhi galat jawab bachte hain.

## Hal tak pahuncho

### Example 1: chhah jars

Sort karne par kinds: 1, 0, 1, 0, 0, 0. Pehli jar kaatne par paanch bachti hain jinmein ek 1 hai: mix 0.32. Seedha average 0.16 hai, par weighted score 0.32 ka 5/6, yaani 0.267 hai. Teen jars ke baad ka cut mix 0.444 aur 0 deta hai: seedha 0.222, weighted 0.444 ka 3/6, yaani wo bhi 0.222.

**Kyun ye example?** Seedha average pehla cut chunta hai aur weighted score doosra.

### Brute force

Har threshold par jars dobara baanto aur gino. 10,000 jars par ye har column ke liye 100 million steps hain.

### Optimal

Program ke running counts sahi hain. Do cheezen badalti hain. Har mix ko uski side ki jars ki ginti se guna karo aur `n` se bhaag do. Phir do barabar values ke beech ki har jagah ko infinite score do, taaki wo kabhi na chuni jaaye.

## Code likho

Input padho, `best_cut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d log n) hai aur extra space O(n) hai.

Aam galti: Shapes par bharosa karna. Toota program kabhi crash nahi hota, aur uska har mix sahi hai; sirf unhe jodna galat hai.

**Har jar ko ek baar gino, aur wahin kaato jahan threshold aa sakta hai.**
