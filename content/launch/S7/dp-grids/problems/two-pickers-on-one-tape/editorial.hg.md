## Samasya

**Do picker ki zyada se zyada sem nikaalo jab unka gap range me rahe.**

```text
Input     Output
3 4 2 3   23
5 0 0 1
0 9 9 0
4 0 0 4
```

Gap 2 ya 3 columns hona chahiye, to do 9 me se ek hi milta hai. 5 aur 1, phir 9, phir 4 aur 4 se 23 banta hai.

## Samasya samjho

- Har row me dono ek-ek column chunti hain.
- Daayein behen hamesha baayein se `low` se `high` columns daayein hai.
- Rows ke beech har ek zyada se zyada ek column hilti hai.

> **Note:** `low` kam se kam 1 hai, to wo kabhi ek column share nahi karti, to koi sem do baar nahi ginti.

## Hal tak pahuncho

### Example 1: ek greedy chunav jo fail hota hai

Maano pehli row me bade numbers baayein hain aur aakhri row me bahut daayein. Row 1 me best dikhne wali jodi us khet tak time par nahi pahunch sakti, kyunki har row me sirf ek column hilte hain.

**Kyun ye example?** Isse dikhta hai ki har jodi ko zinda rakhna hai, sirf best wali ko nahi.

### Brute force

Saari shuruaati jodiyan aur har row me moves ki saari 9 jodiyan try karo. 70 rows me ye bahut zyada hai.

### Optimal

Abhi ki row ke do columns se hi pata chalta hai aage kya ho sakta hai. To state (row, `a`, `b`) hai. Har allowed jodi ke do values ko upar ki row ki aas-paas ki 3 by 3 jodiyon ke best me jodo; gap todne wali jodiyon me bahut chhoti value hai, wo kabhi nahi chuni jaati. Table ke chaaron taraf ek column ka border edge checks hata deta hai. Sirf pichhli row ki jodiyan rakhni hain. Jawab aakhri row ki sabse badi value hai.

## Code likho

Input padho, `bestHarvest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-pickers-on-one-tape-run]]

Time complexity O(9 · n · m^2) hai aur extra space O(m^2) hai.

Aam galti: har behen ka raasta alag chunkar baad me gap check karna, jisse fit hone wali jodiyan chhoot jaati hain.

**Saath chalne wale do walkers ek state banate hain jisme do columns hain.**
