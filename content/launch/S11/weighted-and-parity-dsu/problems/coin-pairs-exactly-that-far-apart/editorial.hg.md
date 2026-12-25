## Samasya

**Har note ke baad wo pairs gino jinka difference pata hai aur `T` ya `-T` hai.**

```text
Input   Output
5 5 3   1
1 2 3   2
3 4 3   4
2 3 0   4
1 4 5   5
5 1 3
```

Note 1 se coins 1 aur 2 me 3 ka antar hai, ek pair. Note 2 coins 3 aur 4 ke liye wahi karta hai. Note 3 coins 2 aur 3 ko ek weight par rakhta hai, jisse coins 1, 3 aur coins 2, 4 ke pairs judte hain.

## Samasya samjho

- Sirf accepted notes se jude coins ka difference pata hota hai.
- Group kabhi tootta nahi, isliye ginti kabhi ghatti nahi.
- `T = 0` par pairs barabar weight wale coins hain.

> **Note:** Takraane wala ya dohraya gaya note groups aur ginti ko waisa hi chhodta hai.

## Hal tak pahuncho

### Example 1: do chhote groups

`T = 2` lo. Ek group ke relative weights 0, 2, 2 hain aur doosre ke 0 aur 4. Ek note unhe aise jodta hai ki doosra group 4 aur 8 par aata hai. Moved weight 4 ko 2 par do coins milte hain, aur 8 ko koi nahi. To 2 naye pairs bante hain.

**Kyun ye example?** Bade group ke do coins ka weight same hai, isliye map me ginti rakhni hoti hai, sirf value ka hona nahi.

### Brute force

Har note ke baad har group ke saare pairs dobara gino. 35000 coins ke group me lagbhag 600 million pairs hote hain.

### Optimal

Har coin apna group aur group ke hisaab se apna weight rakhta hai. Har group ke paas members ki list aur weight se ginti ka map hai. Jodne ke liye shift nikaalo, aur swap karo taaki doosra group chhota ho. Har moved weight ke liye bade map me `v + T` aur `v - T` dekho, `T` zero ho to ek hi baar. Phir moved coins add karo. Coin tabhi move hota hai jab uska group kam se kam double ho, isliye zyada se zyada 17 baar.

## Code likho

Input padho, `pairCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coin-pairs-exactly-that-far-ap-run]]

Time complexity O(n + q log q log q) hai aur extra space O(n) hai.

Aam galti: Saare moved coins ginne se pehle unhe map me daal dena, jisse chhote group ke andar ke pairs dobara gine jaate hain.

**Pairs sirf merge par paida hote hain, aur unhe ginne ka kharcha chhoti side de sakti hai.**
