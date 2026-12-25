## Samasya

**Wo allowed fraction dhoondho jo p/q ke sabse paas ho, jab upar aur neeche dono number par limit ho.**

```text
Input           Output
1               19 6
355 113 20 50
```

355/113 me upar zyada se zyada 20 ho to 22/7 allowed nahi. Sabse paas allowed neeche 3/1 aur upar 19/6 hai, aur 19/6 zyada paas hai.

## Samasya samjho

- `A` upar wale number ki limit hai aur `B` neeche wale ki.
- Jawab hamesha do padosiyon me se ek hai: neeche wali sabse paas allowed value ya upar wali.
- Barabari me chhoti value jeetti hai.

> **Note:** Sirf neeche wale number ki limit wala mashhoor tareeka yahan galat jawab deta hai.

## Hal tak pahuncho

### Example 1: upar wale par tight limit

p/q = 5/2 lo, A = 4 aur B = 4. 0/1 aur 1/0 ke beech 1/1 milta hai, phir neeche wala 2/1 ban jaata hai. Upar wala 3/1 banta hai. Agla fraction 5/2 hai, jiska upar 5 hai aur 4 se bada, to ruk jaao. 2/1 aur 3/1 barabar paas hain, isliye jawab 2/1 hai.

**Kyun ye example?** Exact value maujood hai par allowed nahi, aur dono padosi barabari par hain.

### Brute force

1 se A tak har upar wala aur 1 se B tak har neeche wala try karo. Ye 10^18 pairs tak hain, bahut slow.

### Optimal

p/q ke neeche a/b aur upar c/d rakho jinme bc - ad = 1 ho. Unke beech ka har fraction (m a + n c)/(m b + n d) hota hai jahan m, n kam se kam 1 hain, isliye uska upar kam se kam a+c aur neeche kam se kam b+d hai. Jab a+c ya b+d limit paar kare to beech me kuch allowed nahi, aur sirf do padosi jeet sakte hain. Tez chalne ke liye ek side ko k baar ek saath badhao, jahan k sabse badi value hai jo use p/q ki apni taraf aur dono limits ke andar rakhe. Antar pb - qa aur qc - pd Euclidean algorithm ki tarah ghatte hain, isliye zyada se zyada karib 90 jumps.

## Code likho

Input padho, `bestPair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-shop-closest-token-ratio-run]]

Time complexity O(log(p + q)) a case hai aur extra space O(1) hai.

Aam galti: dono doori floating point me compare karna, jo bahut paas values ko barabar maan leta hai.

**Stern-Brocot tree ke padosi apne beech ki har cheez ko dono numbers me bound karte hain.**
