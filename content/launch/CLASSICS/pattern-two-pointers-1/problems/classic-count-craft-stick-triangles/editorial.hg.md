## Samasya

**Teen sticks ke wo sets gino jo kuch area wala triangle banate hain.**

```text
Input        Output
5            5
13 3 7 5 9
```

Sort karne par lambaiyan 3 5 7 9 13 hain. Sabse lambi 13 ho to (5,9) aur (7,9) chalte hain. 9 ho to (3,7) aur (5,7). 7 ho to sirf (3,5). Kul 5.

## Samasya samjho

- Ek triple me har stick zyada se zyada ek baar aati hai.
- Do barabar sticks bhi do alag choices hain.
- Jin teen lambaiyon me do ka jod teesri ke barabar ho, unse flat shape banta hai, jo nahi gina jaata.

> **Note:** Sort ke baad teen me se sirf ek shart fail ho sakti hai: dono chhoti sticks banaam sabse lambi.

## Hal tak pahuncho

### Example 1: ek lambi stick, kai saathi

2 4 5 6 lo aur 6 fix karo. 2 aur 5 ka jod 7 hai, jo 6 se bada hai. To 4 bhi 5 ke saath chalega: ek baar me do jodiyan. Right pointer 4 par lao: 2 aur 4 ka jod 6 hai, bada nahi, to 2 chhod do.

**Kyun ye example?** Isme dono chaal dikhti hain: jodiyon ka block jodna, aur kaam na aa sakne wali sabse chhoti stick chhodna.

### Brute force

Saare triples try karo. 3000 sticks me ye karib 4.5 billion hain, bahut slow.

### Optimal

Lambaiyan sort karo. Har `k` ko sabse lambi maano, `i = 0` aur `j = k - 1` rakho. Agar `a[i] + a[j] > a[k]`, to `i` se `j - 1` tak ki har stick bhi `j` ke saath chalti hai, to `j - i` jodo aur `j` ghatao. Warna `a[i]` sabse bade bache saathi ke saath bhi chhoti hai, to `i` badhao. Har `k` par ek hi pass lagta hai.

## Code likho

Input padho, `countTriangles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-count-craft-stick-tria-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: test me `>=` lagana, jisse flat triangles gine jaate hain, ya total ko 32 bits me rakhna.

**Sabse badi side fix karo, phir jodiyon ke poore blocks gino.**
