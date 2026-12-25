## Samasya

**Sabse kam voucher value bekaar karne wala raasta chuno, aur unme sabse chhota bill.**

```text
Input   Output
2 3 5   0 10
1 4 2
3 2 3
```

Raaston ke bill 10, 10 aur 9 hain. 10 ka bill theek do 5 wale vouchers hai, jabki 9 me 1 bekaar jaata hai.

## Samasya samjho

- Waste bill se `k` ke agle multiple tak ka fark hai.
- Jo bill pehle se multiple hai, uska waste 0.
- Pehle waste dekha jaata hai, phir bill.

> **Note:** Mehenga raasta behtar ho sakta hai.

## Hal tak pahuncho

### Example 1: do remainders sambhalna

`k = 4` par ek stop tak bill 6 aur 9 se pahunchte hain to dono rakho, kyunki remainders 2 aur 1 hain. Agli fee 3 ho to ye 9 aur 12 bante hain. 12 me kuch bekaar nahi.

**Kyun ye example?** 9 ko 6 se bada maankar hata dete to best jawab kho jaata.

### Brute force

Har raasta chalo aur jode milaao. 100 rows aur columns par raaste karib 10 ki power 58 hain.

### Optimal

Waste sirf remainder tay karta hai, aur ek remainder ke liye chhota bill hamesha behtar hai, kyunki aage ki fees har bill me barabar judti hain. To har stop par `k` numbers rakho: har remainder ka sabse chhota bill. Inhe upar aur baayein wale stop se banao. Aakhri stop par waste 0, 1, 2 try karo, remainder `(k - waste) % k`, aur pehla maujood wala lo.

## Code likho

Input padho, `bestRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:travel-vouchers-least-wasted-m-run]]

Time complexity O(n · m · k) hai aur extra space O(m · k) hai.

Aam galti: har stop par sirf sabse sasta bill rakhna.

**Jab aakhir me sirf remainder matter kare, to use state me daalo.**
