## Samasya

**Purane naam ko sabse kam kharch me naye naam me badlo.**

```text
Input   Output
5       6
ZEBRA
ABRA
```

`E` utaarne ke 5 aur `Z` ko `A` ghumaane ka 1, kul 6.

## Samasya samjho

- Ghumaane ka kharch ghere me chhota raasta hai.
- Taangna aur utaarna dono `K` ke hain.
- Jo tiles rehti hain unka kram nahi badalta.

> **Note:** Ghumaana kabhi utaar kar taangne se mehnga ho sakta hai, aur table khud sasta chunti hai.

## Hal tak pahuncho

### Example 1: ghoom jaane wala pahiya

K = 4 lo aur `AY` ko `BA` banao. A se B ka 1 aur Y se A ka 2, kul 3. Utaarne aur taangne ka koi mel 3 se sasta nahi.

**Kyun ye example?** Y se A, Z se hokar jaata hai, isliye ghera kyun zaroori hai ye dikhta hai.

### Brute force

Har position jodi par teeno kaam try karne wala recursion wahi kaam dohrata hai aur exponential ho jaata hai.

### Optimal

`row[j]` maano ab tak padhe `a` ke letters se `b` ke pehle j letters banane ka sabse kam kharch. Kuch na padha ho to j guna K. `a` ke naye letter x ke liye nayi row i guna K se shuru hoti hai. `b` ke har letter y ke liye: tile ghumao (diagonal value plus pahiye ki doori), ya x utaaro (upar wali value plus K), ya y taango (baayein wali value plus K). Sabse chhota lo. Aakhri cell jawab hai.

## Code likho

Input padho, `cheapestBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:theatre-marquee-letter-wheel-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: letters ka seedha antar lena aur ghera bhool jaana.

**Weighted edits me table wahi rehti hai, sirf daam badalte hain.**
