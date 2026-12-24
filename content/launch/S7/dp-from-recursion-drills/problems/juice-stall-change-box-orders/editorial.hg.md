## Samasya

**Queue ke aise orders gino jinme change box hamesha 0 se m note ke beech rahe.**

```text
Input     Output
3 2 0 2   4
```

3 ₹10 wale aur 2 ₹20 wale customers ke 10 orders hain, par sirf 4 me box 0 se 2 ke beech rehta hai.

## Samasya samjho

- ₹10 wala ek note jodta hai aur ₹20 wala ek note nikaalta hai.
- Sirf customer ka type maayne rakhta hai, kaun hai ye nahi.
- Count bahut bada ho sakta hai, isliye modulo 1000000007 lete hain.

> **Note:** State: i ₹10 wale aur j ₹20 wale aa chuke. Transition: aakhri customer dono me se koi tha. Base case: koi nahi aaya to ek order.

## Hal tak pahuncho

### Example 1: dono type ke do customer

a = 2, b = 2, c = 0 aur m = 1 lo. Box sirf ek ₹10 aur phir ek ₹20 allow karta hai, do baar. To theek 1 order hai, TWTW. Table me har wo cell zero hai jahan box me 2 ya minus 1 note hote.

**Kyun ye example?** Isme dono limits dikhti hain: khaali box ₹20 wale ko rokta hai aur bhara box ₹10 wale ko.

### Brute force

Queue ek ek customer se banao aur dono type try karo. Lagbhag 2 ki power 3000 orders hain, jinhe koi computer nahi gin sakta.

### Optimal

i ₹10 aur j ₹20 customers ke baad box me c + i − j note hote hain, order chahe jo raha ho. To state sirf (i, j) hai. Yahan pahunchne ke tareeke (i−1, j) aur (i, j−1) ke tareekon ka jod hain, aur box range ke bahar ho to zero. Bahar i ka loop chalao aur j par ek row rakho: likhne se pehle row[j] me i−1 wali value hoti hai.

## Code likho

Input padho, `queueWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:juice-stall-change-box-orders-run]]

Time complexity O(a · b) hai aur extra space O(b) hai.

Aam galti: upar wali limit bhool jaana, ya har jod ke baad modulo 1000000007 na lena.

**Jab choices ki ginti baaki sab tay kar de, to wahi poori state hai.**
