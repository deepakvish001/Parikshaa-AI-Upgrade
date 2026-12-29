## Samasya

**Coupon wale bill ki slip ko accountant ke paanch niyamon se milao.**

```text
Input
1
{"lines": [{"item": "bread", "qty": 2, "price": 5000, "rate": 0}, {"item": "plum cake", "qty": 1, "price": 40000, "rate": 18}], "coupon": null, "card": 0}

Output
{"card": 0, "lines": [["bread", 10000, 0], ["plum cake", 40000, 0]], "tax": {"0": 0, "18": 7200}, "to_pay": 57200}
```

Coupon nahi hai, isliye poore daam par tax lena sahi hai: cake par 7200 aur kul 57200. Ye wo din hai jab till aur accountant milte hain.

## Samasya samjho

- Har rate ka apna jod hai, isliye ye maayne rakhta hai ki coupon ka kitna hissa kis line ko mila.
- `spread` har line ko uska hissa deta hai, aur saare hisse milakar coupon ke barabar hain.
- Gift card sirf ye badalta hai ki paisa kahan se aaya, ye nahi ki maal kitne ka hai.

> **Note:** Koi cheez daam kam karti hai ya sirf paisa deti hai, ye sawaal customer ke accountant ka hai. Code likhne se pehle poochho.

## Hal tak pahuncho

### Example 1: ek cake aur Rs 10 kam

Cake Rs 100 ka hai, coupon Rs 10 kam karta hai, rate 18 percent hai. Tax 90 ka 18 percent, yaani 16.20 hai, aur customer ko 106.20 dena hai. Toota hua till 100 ka 18 percent leta hai aur 108 maangta hai.

**Kyun ye example?** Fark, 1.80, theek coupon par laga tax hai, aur yahi customers ne apni slip par pakda.

### Brute force

Ek ek rate lo aur uske liye saari lines padho, exact fractions ke saath. Ye sirf kehne ko dheema hai, kyunki bill mein rate kam hi hote hain.

### Optimal

Coupon aur uske hisse nikalo. Har line ka bacha hua uske rate ke jod mein daalo, har jod par ek baar tax lo, aur sab jodo. Poora dena pata chalne ke baad hi gift card apna hissa deta hai.

## Code likho

Input padho, `till_slip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per bill hai aur extra space O(n) hai.

Aam galti: Tax ko coupon ke percent se ghatana. Seedhe percent coupon mein ye chal jaata hai, aur maximum aate hi ya fixed rakam wale coupon par toot jaata hai.

**Pehle daam, phir tax, phir paisa kaun dega.**
