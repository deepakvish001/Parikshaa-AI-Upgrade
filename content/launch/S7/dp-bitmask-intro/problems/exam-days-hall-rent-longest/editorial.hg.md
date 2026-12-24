## Samasya

**Papers ko exam dinon me aise baanto ki sabse lambi lambaiyon ka jod sabse kam ho.**

```text
Input   Output
3 1 3   8
3 5 4
1 2
```

Papers 1 aur 2 ek din nahi ho sakte. Paper 3, paper 2 ke saath jaata hai, aur kiraya 5 + 3 = 8 hai.

## Samasya samjho

- Ek din me zyada se zyada `h` papers ho sakte hain, aur koi takraav wala joda nahi.
- Din ka kiraya us din ka sabse lamba paper hai, jod nahi.
- Dinon ki ginti par koi seema nahi.

> **Note:** Set ka sabse chhote number wala paper kisi din par hoga hi; bas wahi din chunna hai.

## Hal tak pahuncho

### Example 1: do lambe papers aur do hall

Lambai 20, 2 aur 19 lo, koi takraav nahi aur h = 2. 20 ko 19 ke saath rakhne se 20 + 2 = 22 hota hai. 20 ko 2 ke saath rakhne se 20 + 19 = 39. To do lambe papers ek din lete hain.

**Kyun ye example?** Isme dikhta hai ki dinon ki ginti same ho tab bhi maayne rakhta hai ki kaun saath hai.

### Brute force

Papers ko dinon me baantne ka har tareeka likho. 14 papers ke karib 190 million tareeke hain.

### Optimal

Pehle har wo set mark karo jo ek din ban sakta hai, aur uska sabse lamba paper; dono set ka sabse chhota bit hata kar bante hain. Phir `dp[mask]` sabse chhota `dp[mask ^ day] + rent[day]` hai, jahan `day` `mask` ka allowed subset hai jisme uska sabse chhota paper hai. Subsets par loop ka kul kharch karib 3^n hai.

## Code likho

Input padho, `leastRent` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-days-hall-rent-longest-run]]

Time complexity O(3^n) hai aur extra space O(2^n) hai.

Aam galti: pehle sabse kam din dhundna, jaise takraav ke jodon ki colouring ho. Zyada din wala plan sasta pad sakta hai.

**Set ko groups me todna ho to uske sabse chhote item ka group chuno aur baaki hal karo.**
