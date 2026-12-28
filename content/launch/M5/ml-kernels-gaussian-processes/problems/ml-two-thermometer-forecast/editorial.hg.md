## Samasya

**Noise wali readings se naye ghanton par asli temperature ka mean aur variance nikalo, aur wahan ki taaza reading ka variance bhi.**

```text
Input            Output
1                29.00000000 0.80000000 1.30000000
1 3 25 4 2 0.5   27.42612264 2.82278579 3.32278579
0                25.00000000 4.00000000 4.50000000
30
1
0 2 100
```

Mean 25 ho aur ek reading 30, to surprise 5 hai. Uska variance 5 hai, jisme se 4 asli temperature ke saath common hai, isliye surprise ka paanch mein se chaar hissa maana jaata hai.

## Samasya samjho

- `noise[i]` aur `extra` pehle se variance hain; inhe square mat karo.
- Error reading ka hota hai, asli temperature ka kabhi nahi.
- Variance `y` ki values par nahi tikte, sirf ghanton par.

> **Note:** Ek hi ghante ki do readings theek hain: unke errors matrix ko solve karne layak rakhte hain.

## Hal tak pahuncho

### Example 1: ek thandi subah

Mean 20, s = 3, ek reading 24 jiska error variance 1 hai. Reading ka variance 4 hai. Usi ghante par mean 20 + 3/4 guna 4 = 23 aur variance 3 - 9/4 = 0.75 hai. Extra 1 wali nayi reading ka 1.75.

**Kyun ye example?** Ek reading se har step seedha fraction ban jaata hai.

### Brute force

Har pooche gaye ghante ke liye poora system dobara solve karo. 500 readings aur 10,000 ghanton par ye ek trillion steps hain.

### Optimal

Readings ka covariance saare ghanton ke liye wahi hai, isliye use ek baar lower triangle guna uske transpose mein todo. Us triangle ko saare ghanton ke common covariance aur `y - mu` ke saath solve karo. Mean dono results ka product hai, aur variance ki kami har column ke squares ka sum hai. Sirf diagonal chahiye, 10,000 by 10,000 matrix kabhi nahi.

## Code likho

Input padho, `forecast` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3 + m n^2) hai aur extra space O(n^2 + m n) hai.

Aam galti: Reading aur asli temperature ke covariance mein error jodna, chahe ghanta wahi ho. Error hawa ka hissa nahi hai.

**Surprise se seekho, variance se bharosa karo, aur error tabhi jodo jab thermometer padha jaye.**
