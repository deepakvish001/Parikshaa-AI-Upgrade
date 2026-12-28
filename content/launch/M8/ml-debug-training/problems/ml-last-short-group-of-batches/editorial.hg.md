## Samasya

**Training loop theek karo taaki kai chhote batches milkar theek ek bade batch wala step den, epoch ke ant par bhi.**

```text
Input               Output
1                   -0.28000000
3 1 1 1 2 0.1 100   4.00000000 6.80000000
0
1 2
2 1
1 -3
```

Teen rows, do chhote batches ke groups: do steps hote hain, lambaaiyaan 4 aur 6.8. Mila hua program sirf pehla leta hai aur 0.4 par ruk jaata hai.

## Samasya samjho

- Group do tarah se chhota ho sakta hai: kam chhote batches, ya aakhri chhote batch mein kam rows.
- Print hui lambaaiyaan chhota karne se pehle ki hain, har step ki ek.

> **Note:** Lambaaiyaan achha alarm hain: har umeed wale step ka ek number, warna kuch kho gaya.

## Hal tak pahuncho

### Example 1: do khinchaav jo kat jaate hain

Do chhote batches ke slopes 10 aur -8 hain, aur limit 2 hai. Unka mean 1 hai, isliye kuch chhota nahi hota aur step 1 use karta hai. Mila hua program pehle 10 ka aadha 5 karta hai, use 2 par kaatta hai, phir -4 jodta hai aur -2 paata hai: ulti disha ka step.

**Kyun ye example?** Isse dikhta hai ki jaldi chhota karne se step ulta bhi ho sakta hai.

### Brute force

Phone ko bhool jao aur har epoch ko `size` guna `every` rows ke blocks mein kaato. Jawab sahi hai, par poora group memory mein rakhna padta hai.

### Optimal

Padhte samay do cheezein rakho: kachche slopes ka sum aur rows ki ginti. Group `every` chhote batches ke baad **ya** epoch ki aakhri rows ke saath khatam hota hai. Tab sach mein padhi hui rows se divide karo, naapo, ek baar chhota karo, step lo, aur dono ko saaf karo.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(epochs · n · d) hai aur extra space O(size · d) hai.

Aam galti: Aakhri group bachana par ab bhi `every` se divide karna. Chaar mein se ek chhote batch wala group tab sirf ek chauthai raasta chalta hai.

**Chhote loop mein sirf jodo; faisla group ke ant par karo.**
