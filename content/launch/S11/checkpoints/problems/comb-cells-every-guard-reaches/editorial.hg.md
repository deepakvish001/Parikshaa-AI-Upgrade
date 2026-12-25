## Samasya

**Wo cells gino jo har `i` ke liye guard `i` se `r[i]` steps ke andar hain.**

```text
Input   Output
3       4
0 0 1
1 0 1
0 0 5
```

Pehle do guards ke chaar cells common hain, aur teesra itna bada hai ki sab bache rehte hain.

## Samasya samjho

- Chhe moves `x`, `y` ya `x + y` ko har ek ko zyada se zyada 1 se badalte hain.
- Doori `|dx|`, `|dy|` aur `|dx + dy|` me sabse bada hai.
- Jawab lagbhag 3 · 10^18 ho sakta hai, to 64 bits chahiye.

> **Note:** Ek guard ke cells ek bada hexagon banate hain, aur hexagons ka common hissa phir ek chhe side wali shape hota hai ya kuch nahi.

## Hal tak pahuncho

### Example 1: ek kona kati hui box

Maano x [0, 2] me hai, y [0, 2] me, aur x + y zyada se zyada 3. Box me 9 cells hain. Sirf (2, 2) ka jod 3 se upar hai, to 8 cells bachte hain.

**Kyun ye example?** Isse dikhta hai ki x + y ki range saadi box ke kone kyun kaat deti hai.

### Brute force

Pehle guard ke aas-paas ka har cell saare guards se check karo. Reach 10^9 ho to lagbhag 10^18 cells hain.

### Optimal

Har guard teen ranges deta hai: `x` ki, `y` ki aur `x + y` ki. Ek pass me har range ko saare guards par intersect karo. Koi range khaali ho to jawab 0. Box me `x + y ≤ s` wale pairs ginne ke liye us jod tak ke saare non-negative offset pairs gino, jo ek triangle number hai. Jo width se aage jaate hain unhe ghatao, jo height se aage jaate hain unhe ghatao, aur jo do baar ghate unhe wapas jodo. Jawab upar wale jod ki ginti minus neeche wale jod se theek pehle ki ginti hai.

## Code likho

Input padho, `cellsForAll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:comb-cells-every-guard-reaches-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: khaali hone ka check sirf `x` aur `y` ki range par karna. Tab ginti negative aa jaati hai.

**Hexagon x aur y ki ek box hai jis par x + y ki range lagi hai.**
