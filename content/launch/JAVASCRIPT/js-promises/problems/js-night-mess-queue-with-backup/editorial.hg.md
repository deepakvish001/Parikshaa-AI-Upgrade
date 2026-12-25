## Samasya

**Line ko order mein serve karte hue ek tarah ka failure kaise theek karein aur baaki har failure par kaam rok dein?**

```text
Input                Output
3                    calls C14 C9 T9 C21 T21
14 ok 40 ok 25       14 counter 40
9 empty 0 ok 30      9 tiffin 30
21 empty 0 empty 0   21 none 0
```

Student 14 turant safal hota hai. Student 9 ko backup chahiye. Student 21 dono jagah `empty` se fail hota hai, jo phir bhi normal result hai.

## Samasya samjho

- `empty` expected failure hai; `closed` aur `fire` nahi.
- Calls wali line order dikhati hai, aur ye bhi ki fatal error ke baad kuch call hua ya nahi.

> **Note:** jo `catch` return karta hai usne failure theek kar diya, isliye na samajh aane wale error par use return nahi karna chahiye.

## Hal tak pahuncho

### Example 1: backup par aag

Line mein 2 hai, phir 3. Counter 2 ko `empty` se reject karta hai, to pehla `catch` tiffin room se poochhta hai. Wo `fire` se reject karta hai. Doosra `catch` aisa code dekhta hai jo `empty` nahi, aur use dobara throw karta hai. Pehla promise reject hota hai, student 3 wala `then` skip hota hai, aur caller ko wahi error milta hai.

**Kyun ye example?** ek rethrow peechhe ke sab logon ko rokne ke liye kaafi hai, bina flag ke.

### Brute force

Har student ke callbacks haath se nest karo aur ek flag saath le jao. Har step ko use check karna padta hai, aur asli error alag se sambhalna padta hai.

### Optimal

Line ke liye ek promise rakho aur har student ko `then` se jodo, us student ka promise return karo taaki agla wait kare. Ek student ke liye counter call karo, price ko string banao aur `catch` lagao. Code `empty` na ho to wo throw karta hai, warna tiffin wala promise usi shape ke apne `catch` ke saath return karta hai. Student se bahar nikla rejection baad ke saare steps khud skip kar deta hai. Kaam line ki lambai ke hisaab se linear hai.

## Code likho

Input padho, `serveQueue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: bina test wala `catch`, jo aag ko chupchaap ek aur khaali plate bana deta hai.

**Jo theek kar sako use pakdo, baaki ko aage throw karo.**
