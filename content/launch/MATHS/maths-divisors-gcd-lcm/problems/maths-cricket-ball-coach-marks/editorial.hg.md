## Samasya

**Balls 1 se n tak, har ball number ke wo saare divisors jodo jo kam se kam m hain, modulo 1000000007.**

```text
Input   Output
6 1     33
```

6 balls aur saare coaches ke liye balls par 1, 3, 4, 7, 6 aur 12 aata hai. Kul 33.

## Samasya samjho

- Har d ke liye, `m` se `n` tak, ek coach `d` hai.
- Coach `d`, `n // d` balls par likhta hai.
- Jawab sirf 1000000007 se bacha remainder hai.

> **Note:** Sum n square ke aas paas hota hai, 64-bit integer se bahut bada, isliye raaste me remainder lete raho.

## Hal tak pahuncho

### Example 1: block ke beech se shuruaat

n = 10 aur m = 4 lo. Coach 4 aur 5, 2-2 balls par likhte hain, aur coach 6 se 10, 1-1 ball par. Pehla block (4 + 5) × 2 = 18 jodta hai. Doosra 6 + 7 + 8 + 9 + 10 = 40 jodta hai. Jawab 58 hai.

**Kyun ye example?** Isse dikhta hai ki pehla block m se shuru hota hai, us jagah se nahi jahan wo quotient pehli baar aata hai.

### Brute force

m se n tak har coach par jao. n = 10^10 par ye das billion steps hain, bahut slow.

### Optimal

Sawaal badal do. Ye mat poochho ki har ball par kaunse numbers aate hain, ye poochho ki har coach kitna jodta hai: coach d `d × (n // d)` jodta hai. To jawab isi ka saare d par sum hai. Quotient `q = n // d` padosi d ki ek run tak same rehta hai, aur run `n // q` par khatam hoti hai, jo sabse bada d hai jo n me abhi bhi q baar aata hai. Alag quotients zyada se zyada lagbhag 2√n hote hain, yaani lagbhag 200000 runs. Har run `q` guna lagatar numbers ka sum jodti hai, `(first + last) × count / 2`. Fixed integer wali languages me pehle even factor ko aadha karo, phir guna karne se pehle remainder lo.

## Code likho

Input padho, `markTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-cricket-ball-coach-marks-run]]

Time complexity O(√n) hai aur extra space O(1) hai.

Aam galti: remainder lene se pehle do bade values ko guna karna, jo 64 bits se bahar chala jaata hai.

**Jab bahut saare terms ka quotient same ho, to unhe ek block me jodo.**
