## Samasya

**Checks ka sabse sasta set dhoondho jo hamesha sahi fix tak le jaaye, aur sabse chhota expected kharch jab har check pehle ke outcomes dekh kar chuna ja sake.**

```text
Input         Output
2             6 21 5
3 3 1         5 5 1
8 1 1
1 2 3
4
3 0 0 1 1
2 1 0 1 0
6 0 0 1 2
4 2 0
1 2 3 4
1 1 2 2
5 0 0 0 1 1
7 0 1 1 1 1
```

Case 1 mein fixed plan 6 wala check 3 hai. Adaptive plan check 1 se shuru hota hai aur pehle cause par turant rukta hai, 10 mein se 8 baar. Warna wo 6 aur deta hai, isliye average mein 4.2 ka hai.

## Samasya samjho

- Ek hi fix wale causes ko alag karna zaroori nahi.
- Jin causes ko koi check alag nahi karta wahan bhi search khatam hai, chahe unke fix alag hon.
- Kit har raaste par ek baar paid hoti hai, poore tree mein ek baar nahi.

> **Note:** Adaptive plan fixed se kabhi mehnga nahi: wo hamesha wahi checks chala sakta hai.

## Hal tak pahuncho

### Example 1: teen causes, weights 3, 2, 1

Check X 2 ka hai aur cause 1 ko baaki se alag karta hai, check Y 3 ka hai aur cause 3 ko baaki se; saare fix alag hain. X pehle: sab ke liye 2 · 6, phir causes 2 aur 3 ke liye Y: 3 · 3 = 9, kul 21, yaani 21/6 = 3.5. Y pehle: 3 · 6 = 18, phir causes 1 aur 2 ke liye X: 2 · 5 = 10, kul 28. Sabse achha 7/2 hai; fixed plan 5 ka hai.

**Kyun ye example?** Ye dikhata hai ki weight guna kharch poore tree par jud sakta hai aur bhaag sirf ek baar dena hai.

### Brute force

Har check ko pehla maano aur har hisse ka plan phir se banao. Unhi checks ke har kram ke baad wahi kuch causes laut aate hain, isliye kaam kramon ki ginti ki tarah badhta hai.

### Optimal

Aage ka kharch do hi cheezon par tika hai: ab bhi mumkin causes aur paid kits. Aisi jodiyan zyada se zyada 2^H · 2^K hain, aur pahunchte bahut kam tak hain. Har jodi ke liye set ko baantne wala har check aazmao; uski price, aur kit unpaid ho to uski bhi, set ka poora weight deta hai, phir hisse alag alag solve hote hain. Whole numbers exact rehte hain; kul weight se bhaag aur chhota karna ek hi baar. Fixed plan ke liye checks ke sets se guzro, groups ko baantte jao aur khatam ho chuke groups hatate jao.

## Code likho

Input padho, `adaptive_plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(2^H 2^K E H + 2^E E H) hai aur extra space O(2^H 2^K) hai.

Aam galti: Wo check lena jo abhi per rupaya sabse zyada batata hai. Mehngi kit pehle check par buri dikhti hai aur doosre par faayda deti hai.

**Sirf wahi likho jis par aage ka kharch tika hai; baaki ek table hai.**
