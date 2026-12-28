## Samasya

**Ek pal ki value aur derivatives se `d` baad ki value ka andaza badhte orders ke saath lagao, aur pehla order dhoondho jo kaafi paas ho.**

```text
Input                     Output
1                         3
3 0.50 1.648721 0.01000   1.000000000 1.500000000 1.625000000 1.645833333
1 1 1 1
```

Ye numbers 0 par $e^x$ ke hain, jahan har derivative 1 hai. Order 3 deta hai 1.645833 aur sach 1.648721 hai.

## Samasya samjho

- Order 0 koi derivative nahi leta, isliye K + 1 andaze hain.
- Negative `d` har odd hisse ka sign badal deta hai.
- "Paas" yaani doori, isliye truth se neeche ka andaza bhi waise hi naapa jaata hai.

> **Note:** Gradient descent sirf order 1 par bharosa karta hai. Isiliye uske steps chhote hone chahiye.

## Hal tak pahuncho

### Example 1: upar phenki gayi ball

Jagah 2, speed 10, second derivative −10, d = 0.4. Order 0: 2. Order 1: 2 + 4 = 6. Order 2: 6 − 10·0.16/2 = 5.2. Baaki derivatives 0 hain, isliye 5.2 exact hai.

**Kyun ye example?** Iska asli matlab hai, aur teesra hissa dikhata hai ki neeche ka 2 kahan se aata hai.

### Brute force

Har order ke liye shuru se saare hisse jodo. Isme wahi kaam lagbhag K²/2 baar hota hai.

### Optimal

Order k ka andaza pichhla andaza plus $f_k d^k / k!$ hai. Weight $d^k / k!$ pichhle weight ka d/k guna hai, isliye ek running product se saare weights aur ek running sum se saare andaze milte hain. Phir pehli doori dhoondho jo `tol` se zyada nahi.

## Code likho

Input padho, `step_by_step_guess` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K) hai aur extra space O(K) hai.

Aam galti: k! ko whole numbers mein banana. 21! se wo `int64` mein nahi aata aur bina warning ke bekaar number ban jaata hai.

**Har order ek hissa jodta hai, aur k! isliye hai ki d ki power k ka derivative k baar liya gaya.**
