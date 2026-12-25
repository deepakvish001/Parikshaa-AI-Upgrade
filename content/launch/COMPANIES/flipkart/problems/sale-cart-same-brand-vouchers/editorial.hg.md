## Samasya

**c vouchers me har ek ek brand ke k units me sabse sasta free karta hai; kam se kam amount do.**

```text
Input   Output
6 3 2   1100
9 500
5 100
5 60
9 400
5 80
5 20
```

Sirf brand 5 ke kam se kam 3 units hain. Uska best bundle 100, 80, 60 hai, to 60 free hai aur 1100 dene hain.

## Samasya samjho

- Ek bundle me brands mix nahi hote.
- Bundle ki bachat uska sabse sasta daam hai.
- Vouchers bach bhi sakte hain.

> **Note:** Free unit apne bundle ka sabse sasta hota hai, isliye bundle me mehenge aur paas-paas daam wale units hone chahiye.

## Hal tak pahuncho

### Example 1: socks aur caps ke do brands

k = 2 aur 2 vouchers lo. Brand A me 90, 70, 40, 10 hain aur brand B me 80, 75. Brand A pehle 70 phir 10 bacha sakta hai. Brand B 75 bacha sakta hai. Do sabse badi bachat 75 aur 70 hain.

**Kyun ye example?** Doosra voucher brand A ke pehle bundle par zyada deta hai, uske doosre bundle par kam. Isse pata chalta hai ki saari bachat ek saath compare karni hain.

### Brute force

Zyada se zyada c bundles ka har set try karo. Sets exponential badhte hain, isliye ye bahut chhote cart par hi chalta hai.

### Optimal

Ek brand ke andar daam bade se chhote sort karo. Pehla bundle top k leta hai aur k-th daam bachata hai; agla 2k-th, aur aage bhi aise hi. Ye bachat sirf ghatti hai, isliye saare brands ki c sabse badi bachat ek saath li ja sakti hain.

## Code likho

Input padho, `cartTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sale-cart-same-brand-vouchers-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: poora cart ek saath sort karna, jisse mixed brands ke bundles ban jaate hain.

**Pehle group karo, group ke andar sort karo, phir groups ke paar best values chuno.**
