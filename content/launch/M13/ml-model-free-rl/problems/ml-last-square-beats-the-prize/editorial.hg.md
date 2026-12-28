## Samasya

**Log ki kin rows ke baad jeetne ko kuch nahi bachta, aur tab scores kya hain?**

```text
Input             Output
1                 2.000000 1.500000
3 2 3 2 0.5 0.5   0.000000 7.500000
0 0 1 1 0         0.000000 0.000000
1 1 10 0 1
0 1 2 2 2
```

Ghar pahunchne wala round dono readings mein theek 10 ko target maanta hai, isliye uska score 5, phir 7.5 hota hai, aur 10 ke paar kabhi nahi ja sakta.

## Samasya samjho

- `flag = 1` ke baad likha khaana kisi aur round ka hai.
- `flag = 2` ke baad likha khaana wahi hai jahan aage wala token sach mein khada hai.
- Kisi khaane ka best score negative bhi ho sakta hai.

> **Note:** Toota program ghar ko uske number se dhoondhta tha, yaani aakhri khaana. Is log mein ghar ka koi number nahi hai, isliye test ko ant kabhi dikha hi nahi, aur har naya round apni value pichhle mein jodta gaya.

## Hal tak pahuncho

### Example 1: do khaanon ka board, alpha 1, gamma 0.5

Log (1, 0, 8, 0, 1) hai, phir (0, 0, 2, 1, 2). Reading 1: khaana 1 ko 8 milta hai. Khaana 0 ko ghanti ne khaane 1 par roka, isliye use 2 + 0.5 · 8 = 6 milta hai. Reading 2 kuch nahi badalti: 8 aur 6. Toota program khaane 0 ko sirf 2 deta hai, aur reading 2 mein khaane 1 ko 8 + 0.5 · 2 = 9.

**Kyun ye example?** Isme ek sachcha ant hai aur ek rukawat, aur dono ke saath ek doosre ka ulta karna padta hai.

### Brute force

Har flag ke matlab se ek branch likho. Kaam har row aur reading par ek chhota step hai.

### Optimal

Sirf ye poochho ki round khatam hua ya nahi. `flag == 1` ho to target `r` hai. Flag 0 aur 2 ke liye `r` aur `gamma` guna row `z` ka best score. Khaane ke number wali jaanch poori hata do.

## Code likho

Input padho, `scores_from_log` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · passes · A) hai aur extra space O(S A) hai.

Aam galti: Har us flag par rukna jo 0 nahi hai. Chadhna band ho jaata hai aur test theek lagta hai, par jin khaanon par practice ka time aksar khatam hua wo ab asliyat se bure lagte hain.

**Rukawat ant nahi hoti.**
