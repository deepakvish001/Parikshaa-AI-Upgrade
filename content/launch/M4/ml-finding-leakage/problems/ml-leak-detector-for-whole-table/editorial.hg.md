## Samasya

**Har column ko do strengths aur ek code do, aur wo test rows gino jo train mein bhi hain.**

```text
Input          Output
1              1
6 2 4 0.9      1.000000 0.500000 1
5 nan 12 2     0.500000 1.000000 2
1 7 15 2       0.666667 0.500000 3
4 nan 11 3     0.666667 0.666667 0
2 3 14 1
1 9 13 3
3 nan 16 nan
1 0 1 0 0 1
1 7 15 2
5 nan 12 3
```

Column 1 apni values se alag karta hai, column 2 sirf khaali khaanon se, column 3 ID hai, aur column 4 aam hai. Ek test row train se copy hui hai.

## Samasya samjho

- Strength sirf numbers ke kram par tiki hai, isliye scaling ki zaroorat nahi.
- Gap ki jaanch 0 aur 1 ki list par wahi niyam lagati hai.
- Code pehli fit hone wali wajah par ruk jaata hai.

> **Note:** Saaf code koi saboot nahi hai. Do seedhe saade columns mil kar jawab bata sakte hain, aur tab sirf ye sawaal kaam aata hai ki table bani kaise.

## Hal tak pahuncho

### Example 1: barabari haath se

Values 4, 2, 2, 1 aur y = 1, 1, 0, 0. Pairs hain 4 aur 2: jeet, 4 aur 1: jeet, 2 aur 2: aadha, 2 aur 1: jeet. Ye 4 mein se 3.5 hai, isliye P = 0.875. Barabar values ke groups se: 2 par ek zero neeche aur ek barabar hai, yaani 1 + 0.5; 4 par do zeros neeche hain.

**Kyun ye example?** Values dohrayi jaayein to bhi dono tareekon ka jawab ek hona chahiye.

### Brute force

Saare pairs milao. Har group mein 10,000 rows hon to ek hi column ke 100 million pairs hain.

### Optimal

Column ki alag alag values dhoondho aur har ek par ones aur zeros gino. Zeros ka running sum batata hai ki kitne neeche hain. Kisi value ka har one unhe jeetta hai aur apne saath wale zeros ka aadha. Sirf sorting mein samay lagta hai. Shared rows ke liye `nan` ki jagah aisa number rakho jo aa hi nahi sakta, dono tables ki alag rows ko ek saath number do, aur test ke numbers train ke numbers mein dhoondho.

## Code likho

Input padho, `leak_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d * (n + u) log(n + u)) hai aur extra space O((n + u) * d) hai.

Aam galti: Barabar values ko alag alag rank dena. Gap column mein sirf do values hain, isliye tab strength rows ke kram par nirbhar ho jaati hai.

**Sab columns mil kar kya kehte hain, us par bharosa karne se pehle har column ko akele jaancho, uske khaali khaane bhi.**
