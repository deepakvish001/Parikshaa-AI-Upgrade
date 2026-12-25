## Samasya

**Sensors ke wo triples gino jinke points ek line par nahi hain.**

```text
Input   Output
5       6
0 0
1 1
2 2
2 0
2 0
```

Paanch sensors se 10 triples bante hain. Diagonal (0,0), (1,1), (2,2) ek kharab triple hai. (2,0) ke do sensors kisi teesre ke saath teen aur dete hain. To 10 − 4 = 6.

## Samasya samjho

- Sensors number se gine jaate hain, position se nahi.
- Ek spot ke do sensors kisi bhi teesre ke saath ek line par hote hain.
- Jawab 32 bits me aa jaata hai, kyunki C(1500,3) lagbhag 5.6·10^8 hai.

> **Note:** Slope ko decimal me kabhi compare mat karo. Integer pairs lo.

## Hal tak pahuncho

### Example 1: ek chhoti line aur ek stack

Sensors (0,0), (0,0), (1,1), (2,2) par hain. Spot (0,0) ka weight 2 hai. Wahan do aur baad ka ek sensor 1·2 = 2 kharab triples dete hain. Wahan ek aur usi diagonal ke do baad wale spots 2·1 = 2 aur dete hain. Saare 4 triples kharab hain, to jawab 0 hai.

**Kyun ye example?** Isme anchor wale dono tarah ke kharab triples aate hain.

### Brute force

Saare triples ko cross product se test karo. 1500 sensors par ye 5.6·10^8 tests hain.

### Optimal

Kharab triples gino aur C(n,3) se ghatao. Alag spots ko unke weights ke saath sort karo. Har line ka ek sabse chhota spot hai, to har kharab triple wahin gino. Anchor par weight w aur baad me R sensors hon: teeno anchor par C(w,3), do anchor par C(w,2)·R. Anchor par ek ho to baaki do same direction me hone chahiye; s sensors wale group me weight u ka spot jodte waqt w·(s·u + C(u,2)) jodo. Reduced direction (dx/g, dy/g) ka pehla nonzero part positive hota hai, to har line ki ek hi key hai.

## Code likho

Input padho, `countTriangles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-triangles-from-ward-sens-run]]

Time complexity O(n² log C) hai aur extra space O(n) hai.

Aam galti: ek spot ke sensors ko alag points maanna aur zero se divide karna ya triples kho dena.

**Ek point fix karo, direction se group karo, pairs gino.**
