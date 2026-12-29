## Samasya

**Har price label ka text ek hi format object se banwao.**

```text
Input          Output
4              Rs 25.05
shelf 2505     Rs 50.00
pack 1250 4    Rs 3.33
each 1000 3    Rs 18.00
sale 2000 10
```

2505 paise `Rs 25.05` hai. 1250 ke chaar pieces 5000 bante hain, 1000 ka ek tihaai 333 ke sabse paas hai, aur 2000 par 10 % hatne se 1800 bachta hai.

## Samasya samjho

- `Labels` dukaan ka hisaab jaanta hai. Format rounding aur likhna jaanta hai.
- `text(paise, parts)` fraction leta hai, isliye raaste mein kuch khota nahi.
- Jiske paas `text` hai wo format ban sakta hai, program ka `WholeRupees` bhi.

> **Note:** Rounding bhi ek knowledge hai. Chaar rounding matlab ek sawaal ke chaar jawab.

## Hal tak pahuncho

### Example 1: 75 paise ki do pencil

`each(75, 2)` 75 aur 2 aage deta hai. `RupeeFormat` 37.5 nikaalta hai, upar 38 karta hai aur `Rs 0.38` likhta hai. `WholeRupees` ko wahi do number milte hain aur wo `1/-` likhta hai.

**Kyun ye example?** Label ek, format do, aur `Labels` ne dono baar ek hi kaam kiya.

### Brute force

Chaaro methods ko ek ek karke theek karo jab tak wo mil na jaayen. Tab rupee wale label sahi hain. Dukaan ke doosre format ke liye phir bhi raasta nahi, aur agla badlav matlab chaar edit.

### Optimal

`RupeeFormat` rounding aur `Rs 0.00` ka roop rakhta hai. `Labels` diya hua format rakhta hai, aur har method ek line ka hai jo exact amount batata hai. `sale` ke liye amount `paise * (100 - percent)` bata 100 hai.

```text
  Labels ------------------> «interface» MoneyFormat
   shelf(paise)          1     text(paise, parts)
   pack(paise, pieces)          ^            ^
   each(paise, pieces)          |            |
   sale(paise, percent)    RupeeFormat   WholeRupees
                                         (the program's own)
```

## Code likho

Ek `Labels` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a label hai aur extra space O(1) hai.

Aam galti: `Labels` ke andar round karna aur baad mein format karna. 101 paise par 1 % hatao to 99.99 paise hai, jo 99 ban jaata. Uske baad ek aur rounding ho to galtiyan jud jaati hain.

**Hisaab exact karo, aur round ek hi baar, wahin jahan text likha jaata hai.**
