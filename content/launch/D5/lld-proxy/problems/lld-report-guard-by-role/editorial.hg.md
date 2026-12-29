## Samasya

**Kisi bhi report ke aage usi interface wala guard lagao aur sirf allowed calls aage jaane do.**

```text
Input                     Output
9                         saved
user asha editor          40
allow editor read         denied
allow editor write        sales-report
write asha sales jan 40   denied
read asha sales jan
clear asha sales jan
title asha sales
user ravi guest
read ravi sales jan
```

Role editor ke paas `read` aur `write` hain, isliye 40 save hota hai aur padha jaata hai. `clear` ko doosra haq bhi chahiye, aur guest ke paas koi haq nahi.

## Samasya samjho

- Report apna kaam karti hai, rules jaante hain kaun kya kar sakta hai, guard dono ko jodta hai.
- Roki gayi call asli report mein koi nishaan na chhode, ek read bhi nahi.
- Roles aur rules badalte rehte hain jabki guard zinda rehte hain.

> **Note:** Ye protection proxy hai: caller ke haath mein ek `Report` hai aur use dikhta nahi ki koi check kar raha hai.

## Hal tak pahuncho

### Example 1: school ka marks register

Role teacher padh aur likh sakta hai. Nita teacher hai aur 72 likhti hai. Phir uska role parent ho jaata hai, jise kuch allowed nahi. Uska purana guard ab `denied` kehta hai, aur register tak ek hi call pahunchti hai.

**Kyun ye example?** Guard badlaav se purana hai, isliye dikh jaata hai ki role poochha ja raha hai ya yaad rakha gaya hai.

### Brute force

Har report ke har method mein `if role == "editor"` likho. Naya role ya doosri kism ki report aayi to wahi badlaav kai jagah, aur ek bhooli hui jagah khula darwaza hai.

### Optimal

`AccessRules` har role ke actions ka set rakhta hai. `GuardedReport` asli report, user aur rules rakhta hai, aur har method pehle poochta hai, phir aage bhejta hai. Wo sirf interface istemal karta hai, isliye sealed report aur doosre guard ke saath bhi chalta hai.

```text
              «interface» Report  <----------+
            title, read, write, clear        | real
             ^          ^           ^        |
             |          |           |        |
        FileReport SealedReport  GuardedReport
        (the program's)            |        |
                                   v        v
                                 User   AccessRules
                                 role   allow, forbid, can
```

## Code likho

Ek `GuardedReport` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(r) for r roles hai.

Aam galti: Constructor mein `user.role()` save kar lena. Saaf dikhta hai aur chhote test mein chal jaata hai, par naukri badalne wale ke paas purane haq tab tak rehte hain jab tak guard hai.

**Check call ke waqt karo, asli object ko chhoone se pehle.**
