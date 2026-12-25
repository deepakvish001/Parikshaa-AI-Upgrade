## Samasya

**Trains ke bahut pairs ke liye wo stations gino jahan dono rukti hain.**

```text
Input        Output
3 4          1
3 10 20 30   2
2 30 40      1
3 50 10 30   2
1 2
3 1
2 1
2 2
```

Train 1, 10, 20 aur 30 par rukti hai, aur train 2, 30 aur 40 par, to ek station saanjha hai. Pair (1, 2) wapas (2, 1) bankar aata hai aur jawab wahi hai.

## Samasya samjho

- Sawaal trains ka unordered pair hai.
- Train khud ke saath poochho to jawab uske halts ki ginti hai.
- Station codes sorted nahi hain.

> **Note:** Saare halts ka sum chhota hai, to ya thodi trains lambi hain ya bahut saari chhoti, dono nahi.

## Hal tak pahuncho

### Example 1: ek lambi train aur chhoti trains

Train 1, 1 se 6 tak rukti hai, train 2 sirf 4 par. Train 2 par chalne me ek look-up lagta hai aur jawab 1. Train 1 par chalte to chhe lagte.

**Kyun ye example?** Ek hi jawab ka kharcha bahut alag ho sakta hai, is par ki tum kis taraf chalte ho.

### Brute force

Har sawaal me har halt ko har halt se milao. 25000 halts wali do trains ek sawaal me 625 million comparisons dete hain.

### Optimal

Har train ka set ya sorted array rakho. Naye pair ke liye kam halts wali train par chalo aur dusri me dhoondho. Jawab `min · 100000 + max` par store karo. Ye tez kyon hai? Pair ka kharcha zyada se zyada chhota size `s` hai. Total size `N` ho to `s` ya usse badi trains `N / s` se zyada nahi, to lambi trains ke alag pairs kam hain. Ise `q` sawaalon ke saath balance karo to lagbhag `N · √q` look-ups, kuch das million.

## Code likho

Input padho, `sharedHalts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:halts-shared-by-two-trains-run]]

Time complexity O(total · √q) in the worst case hai aur extra space O(total + q) hai.

Aam galti: jawab yaad na rakhna, kyunki lambi trains ka ek pair 40000 baar poocha ja sakta hai.

**Chhoti taraf chalo, aur ek pair do baar mat karo.**
