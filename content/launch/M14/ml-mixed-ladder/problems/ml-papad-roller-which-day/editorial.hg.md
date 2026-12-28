## Samasya

**Tay karo ki roz ke numbers ka ek level hai ya do, aur doosra kis din shuru hota hai.**

```text
Input         Output
2             4 2.000000 8.000000
6 2 5         0 1.500000 1.500000
2 1 3 8 9 7
4 1 3
1 2 1 2
```

2, 1, 3 aur 8, 9, 7 mein baantne par har taraf squared gaps 2 bachte hain; 5 ki price ke saath bhi ye 58 se bahut kam hai.

## Samasya samjho

- Jawab nayi setting ka pehla din hai, purani ka aakhri nahi.
- Har hissa apne gaps jodta hai, isliye lamba hissa chhote se bhaari hai.
- Barabar cost ka matlab hai ki kuch nahi badla.

> **Note:** Price na ho to sabse achha cut ek mean se kabhi nahi haarta. Price hi asli khisakne ko kismat se alag karti hai.

## Hal tak pahuncho

### Example 1: paanch shaant din

Numbers 1, 1, 4, 5, 4, price 3 aur least 2. Ek mean 3 hai aur cost 4 + 4 + 1 + 4 + 1 = 14. Din 3 ke badlaav ke means 1 aur 4.333 hain aur cost 0 + 0.667 + 3 = 3.667. Din 4 ka badlaav 6 + 0.5 + 3 = 9.5 ka hai. Din 3 jeetta hai.

**Kyun ye example?** Dono cuts ek mean ko haraate hain, isliye dikhta hai ki sabse sasta hi lena hai.

### Brute force

Har din par kaato aur saare gaps dobara jodo. 50,000 dinon par ye 2.5 billion steps hain.

### Optimal

Ek hisse ke squared gaps hain uske squares ka sum minus uske sum ka square divided by ginti. Do running sums har aage wale hisse ke liye ye dete hain, aur poore mein se aage wala ghatao to peeche wala milta hai. Saari costs ek array expression se nikalti hain; phir allowed din, price aur ties lagte hain.

## Code likho

Input padho, `roller_change` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Do dinon ke beech ka sabse bada uchhaal lena. Ek shor wali jodi kam batati hai; kai dinon ka level bahut batata hai.

**Model ka har extra number apna kharch khud nikaale.**
