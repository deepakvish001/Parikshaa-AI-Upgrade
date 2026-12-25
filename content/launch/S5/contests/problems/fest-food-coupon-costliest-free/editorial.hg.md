## Samasya

**Dishes ke wo non-empty sets gino jinka total, us set ka sabse ooncha daam ghata kar, `B` tak ho.**

```text
Input           Output
5 30            20
40 10 25 30 5
```

Paanch dishes se 31 orders bante hain. Free dish hamesha order ki sabse mehengi hoti hai, to 40 + 30 me sirf 30 lagte hain aur paise diye ja sakte hain, jabki 40 + 30 + 5 ke nahi.

## Samasya samjho

- `B` tumhare paas ke paise hain, aur free dish unme se kuch nahi leti.
- Barabar daam hone par bhi dishes alag hain.
- Jawab `2^36 - 1` tak ho sakta hai, isliye 64 bits chahiye.

> **Note:** Free dish poore order par depend karti hai, isliye do hisson ko aankh band karke nahi jod sakte.

## Hal tak pahuncho

### Example 1: chaar dishes

Inhe 2, 3, 6, 8 me sort karo aur `B = 5` lo. Sasta hissa 2 aur 3, mehenga 6 aur 8. 6 aur 8 wala set 6 deta hai, pehle hi zyada. Akele 8 wala set 0 deta hai, aur saste sums 0, 2, 3, 5 sab fit hote hain, to 4 orders.

**Kyun ye example?** Isse dikhta hai ki ek mehengi dish chunte hi free dish pata chal jaati hai aur saste dishes ke poore paise lagte hain.

### Brute force

Har set aazma kar check karo. 36 dishes par ye lagbhag 69 billion sets hain.

### Optimal

Daam sort karke sasta aur mehenga hissa banao. Sirf saste dishes wale orders sums banate waqt hi gin lo. Baaki har order me free dish mehenge hisse ki sabse badi hai, to us hisse ka kharch uske total minus uski apni sabse badi dish hai, jo saste dishes par depend nahi karta. Saare saste sums ek baar sort karo, aur har mehenge set ke liye binary search se gino ki kitne `B` minus us kharch tak hain.

## Code likho

Input padho, `countOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-food-coupon-costliest-fre-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: sort kiye bina baant dena. Tab free dish kisi bhi taraf se aa sakti hai aur matching galat daam ghata deti hai.

**Jab niyam sabse bade chune hue item ki baat kare, to pehle sort karo taaki pata ho wo kis hisse me hai.**
