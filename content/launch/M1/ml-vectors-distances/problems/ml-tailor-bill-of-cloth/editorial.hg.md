## Samasya

**Metres ki list aur usi kram ki rates ki list se poora bill nikaalo.**

```text
Input                 Output
2                     990.000000
3                     650.000000
2.50 1.00 3.00
120.00 450.00 80.00
2
4.00 -1.50
200.00 100.00
```

Teen products 300, 450 aur 240 hain, aur milkar 990 bante hain.

## Samasya samjho

- Dono lists ki jagah `i` ek hi kapde ki baat karti hai.
- Negative metres matlab kapda wapas gaya, isliye wo product ghat jaata hai.
- Jawab ek hi number hai, lists chahe kitni bhi lambi hon.

> **Note:** Yahi sum machine learning mein har jagah lautta hai: model har input ko ek weight deta hai aur products jod kar score banata hai.

## Hal tak pahuncho

### Example 1: do tukde aur ek wapsi

Metres 2, 1 aur -3, rates 100, 250 aur 50. Products 200, 250 aur -150 hain. Bill 200 hota hai, phir 450, aur ghat kar 300.

**Kyun ye example?** Isse dikhta hai ki minus sign ke liye alag step nahi chahiye; product use khud saath le jaata hai.

### Brute force

Loop se har jagah jao, multiply karo aur chalte bill mein jodo. 40,000 kapdon par ye 40,000 chhote Python steps hain: yahan theek, par jab model ise lakhon baar kare to dheema.

### Optimal

NumPy arrays ko jagah ke hisaab se multiply karta hai aur products ko tez compiled code ke andar jodta hai. Kaam ab bhi har jagah ek product aur ek jod ka hai, isliye time `n` ke saath badhta hai.

## Code likho

Input padho, `cloth_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Pehle jodna aur baad mein multiply karna. Total metres guna average rate sirf kismat se sahi hota hai, kyunki wo bhool jaata hai ki kis kapde ka kaunsa rate tha.

**Pehle jodidaar multiply karo, phir sab jod do.**
