## Samasya

**Saare `n!` aane ke krams me clerk kitni requests accept karti hai, unka jod.**

```text
Input   Output
3 3     10
1 2
2 3
3 3
```

A, B, C requests me chaar kram do requests accept karte hain aur do kram sirf B, to total 10 hai.

## Samasya samjho

- Request `l[i]` se `r[i]` tak ke saare din rok leti hai.
- Aane ka kram tay karta hai ki din kise milte hain.
- Barabar requests bhi alag gini jaati hain.

> **Note:** Saare krams ka total = `n!` gunaa ek random kram ka average.

## Hal tak pahuncho

### Example 1: ek lambi request aur do chhoti

Din 1..2 par requests `1 2`, `1 1`, `2 2`. Har ek 1/3 chance se pehle aati hai. Lambi wali se 1 milta hai. Har chhoti se 2, kyunki doosri chhoti phir bhi aa jaati hai. Average 5/3 hai, aur 5/3 · 6 = 10.

**Kyun ye example?** Isse dikhta hai ki khaali block me sirf pehli aane wali par case banana hai.

### Brute force

Saare `n!` krams chalao. 20 requests par hi ye namumkin hai, aur yahan `n` 100000 hai.

### Optimal

`E[L][R]` = din `L..R` khaali hone par expected count. Wahan sirf andar wali requests accept ho sakti hain. Unme pehli koi bhi barabar chance se hai aur pakka accept hoti hai. Wo block ko do hisson me todti hai jo phir kabhi nahi milte, aur har hisse me kram ab bhi random hai. Left hisse ke liye requests ko start din se aur right ke liye end din se group karo. Tab har block O(T) aur saare O(T^3). Average ke liye modular inverse lo.

## Code likho

Input padho, `totalHeld` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:judge-accepts-requests-in-any-run]]

Time complexity O(T^3 + n) hai aur extra space O(T^2) hai.

Aam galti: barabar requests ko ek maan lena. Isse pehle aane ka chance badal jaata hai.

**Random kram me poocho pehle kaun aaya, aur usse problem ko todne do.**
