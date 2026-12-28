## Samasya

**Har passenger ke liye wo seat dhoondo jiska ghumav vector ko uski noisy copy ke sabse paas laata hai.**

```text
Input           Output
1               1 0.005050
2 2 4 10        3 0.006285
1 0 0.5 0.9
2 1 -2.2 -0.7
```

(1, 0) ko ek radian ghumane par (0.540, 0.841) milta hai. (0.5, 0.9) se farq 0.040 aur 0.059 hain, aur unke squares ka jod lagbhag 0.005 hai.

## Samasya samjho

- Seats 0 se shuru hoti hain, aur seat 0 matlab koi ghumav nahi.
- Zero wala vector har seat par ek jaisa dikhta hai, isliye jawab seat 0 hai.
- Miss squared distance hai; root nahi lena.

> **Note:** Akela tez pair padosi seats ko alag karta hai par lagbhag har 6 seats par laut aata hai. Dheeme pairs batate hain ki kaunsa chakkar hai. Dono milkar seat tay karte hain, jaise ghadi ki suiyan.

## Hal tak pahuncho

### Example 1: ek pair, do seats

(3, 0) aur copy (2, 2) lo. Cosine wala number 3 · 2 + 0 · 2 = 6 hai, sine wala 3 · 2 - 0 · 2 = 6. Seat 0 ka mel 6 hai, seat 1 ka 6 · 0.540 + 6 · 0.841 = 8.29. Seat 1 jeeti, miss 9 + 8 - 2 · 8.29 = 0.42.

**Kyun ye example?** Dono numbers ek hi baar nikle aur dono seats ke kaam aaye.

### Brute force

Har vector ko har seat tak ghumao. Ye 4 million pairs guna `d` channels hain: loop mein bahut dheema, aur ek bade array mein bahut zyada memory.

### Optimal

Miss `|x|² + |y|² - 2 · agreement` hai, isliye sabse bada agreement (mel) dhoondo. Pair (a, b) aur (e, f) ke liye wo `(ae + bf) cos + (af - be) sin` hai. Tables `(n, d/2)` guna tables `(d/2, P)` se saare mel ek saath milte hain, aur `argmax` pehla sabse bada deta hai.

## Code likho

Input padho, `find_seats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n P d) hai aur extra space O(n P) hai.

Aam galti: Sine wale hisse mein `be - af` likhna. Wo ulta ghumav hai, aur seat 0 phir bhi sahi aati hai.

**Jo vector par tika hai use seat wale hisse se alag karo, phir ek matrix product har seat aazma leta hai.**
