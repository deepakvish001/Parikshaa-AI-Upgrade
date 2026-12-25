## Samasya

**Pehle jawab se faisla karke baaki sabko ek baar kaise rokein?**

```text
Input    Output
3 2      ok 1 5
p 0      stopped 1 3
p 0
p 0
2 ok 5
1 ok 9
```

Cabin 2 event 1 par bolta hai, isliye promise 5 se fulfil hota hai aur cabin 1 aur 3 array ke order mein roke jaate hain.

## Samasya samjho

- Pehle aaya "na" baad mein aaye "haan" se jeetta hai.
- Haarne wale jobs baad mein bhi settle hote hain; unke handlers phir bhi chalte hain.
- `stop` ek method hai, isliye use uske runner par call karo.

> **Note:** khali race ko koi nahi jeet sakta.

## Hal tak pahuncho

### Example 1: kharab stop button

Teen cabins lo, aur cabin 1 ka button throw karta hai. Cabin 3 pehle jawab deta hai. Flag set hota hai, phir cabin 1 ko roka jaata hai: wo throw karta hai, `catch` use pakad leta hai, aur cabin 2 roka jaata hai. Uske baad promise value leta hai. Jab cabin 2 baad mein jawab de, flag pehle se set hai, to koi dobara nahi roka jaata.

**Kyun ye example?** isme flag aur `try` dono chahiye.

### Brute force

Har event ke baad saare jobs mein dhundho ki kiska result aaya. Promise apni state nahi batata, to har result khud likhna padega aur phir dhundhna padega.

### Optimal

Ek `finish(winner, settle, outcome)` likho. Flag set ho to turant lautta hai, warna flag set karta hai, baaki har runner ka `stop` `try` ke andar call karta hai, aur settle karta hai. Ise `Promise.resolve` ke zariye har job par success aur failure dono ke liye lagao. Pehle se settled jobs ke handlers array order mein chalte hain, to tie rule muft mein mil jaata hai.

## Code likho

Input padho, `raceAndStop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: ye maan lena ki bahar wala promise baad ki calls ignore kar dega; wo karta hai, par `resolve` ke paas likhi stop calls phir se chalti hain.

**Promise ek baar settle hota hai, tumhare side effects tab tak nahi jab tak tum khud na karo.**
