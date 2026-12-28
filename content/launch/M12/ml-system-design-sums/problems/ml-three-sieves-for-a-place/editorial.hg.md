## Samasya

**Tay karo ki pehli do chhalniyan kitni jagahen rakhein, taaki time ke andar sahi jagah sabse zyada baar dikhe.**

```text
Input       Output
1           2 1 1.000000 10
2 4 2 2 1
5 1 3 12
2 4
1 2
1 2
9 8 2 1
3 9 8 1
5 7 1 9
2 4 6 1
4 6 2 8
1 5 7 2
```

Pehle 2 aur phir 1 rakhne par dono sahi jagahen 10 microseconds mein dikhti hain. 4 rakhne par jagah 3 andar aati hai, jo middle model ko zyada hi pasand hai.

## Samasya samjho

- Har chhalni sirf apna score dekhti hai; pehle wale bhula diye jaate hain.
- Sirf budget ke andar wali jodiyan ginti hain jinme `show ≤ b ≤ a` ho.
- Recall heavy model ke baad naapa jaata hai, jahan rider dekhta hai.

> **Note:** Teams aksar har chhalni ko akele uske apne recall se tune karti hain. Yahan dikhta hai ki wo kyun fail hota hai: chhalniyan ek hi time budget baantti hain, aur ek ke mehmaan agli ki mushkil hain.

## Hal tak pahuncho

### Example 1: ek search, paanch jagahen

Cheap kram: P, Q, R, S, T, aur R sahi hai. Middle kram: S, R, T, Q, P. `a` = 3 par P, Q, R mein R pehla hai, isliye `b` = 1 kaafi hai. `a` = 5 par S, R se pehle aata hai aur `b` = 1 use kho deta hai; `b` = 2 chahiye, jo ek heavy call zyada hai.

**Kyun ye example?** Isse dikhta hai ki pehla size badalne se doosre ki zaroorat badal jaati hai.

### Brute force

Har jodi aur search ke liye saari chhalniyan chalao. Isme wahi scores 64 baar tak sort hote hain.

### Optimal

Cheap score se ek baar sort karo. Har `a` ke liye un jagahon ko middle score se ek baar lagao; har `b` us list ka pehla hissa hai. Sahi jagah tab dikhti hai jab wo usme ho aur `show` se kam jagahen usse behtar hon. Hits ki poori ginti compare karo, phir time, phir `a`.

## Code likho

Input padho, `best_sieves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · n log(n) + x · q · n log(n) + x · y · q · n) hai aur extra space O(q · n) hai.

Aam galti: Budget jitna de utne bade sizes lena, jaise zyada hamesha behtar ho.

**Poori funnel ko us cheez se jaancho jo ant mein nikalti hai.**
