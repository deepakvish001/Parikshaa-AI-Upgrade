## Samasya

**Din aur mahine ka wo ek kram dhoondho jo poori sheet par baithe, ya bolo ki kuch tay nahi hota.**

```text
Input
1
{"sent_on": "2026-07-10", "cells": ["03/04/2026", null, "17/4/2026", "5/6/2026"]}

Output
{"dates": ["2026-04-03", null, "2026-04-17", "2026-06-05"], "order": "day first"}
```

`17/4/2026` month first ko hata deta hai, aur isse baaki unclear cells bhi clear ho jaate hain.

## Samasya samjho

- Kram poori sheet ka hota hai, isliye ek batane wala cell sabka faisla karta hai.
- Do cheezein kram ko hataati hain: date jo calendar mein nahi, aur date jo `sent_on` ke baad ki hai.
- Poochna sahi jawab hai. Andaaza nahi.

> **Note:** Yard ko ek unclear cell bhejo aur poocho ki wo kaunsa din tha. Format ke sawaal se ye unke liye jaldi hota hai.

## Hal tak pahuncho

### Example 1: shaadi hall ki booking list

5 March 2026 ko bheji: `2/3/2026` aur `4/1/2026`. Day first se 2 March aur 4 January, dono theek. Month first se 3 February aur 1 April, jo bahut baad ka hai. Isliye day first.

**Kyun ye example?** Koi number 12 se upar nahi, phir bhi sheet padhi ja sakti hai.

### Brute force

Bhejne ke din tak ke saare din dono style mein likho aur har cell ko dhoondho. Kuch cells padhne ke liye hazaaron entries lagti hain.

### Optimal

Column do baar padho, har kram se ek baar. Pehli namumkin date par us padhaai ko roko. Dono bachein to unhe milao: ek jaisi lists theek hain, alag lists yard ke paas wapas jaati hain.

## Code likho

Input padho, `read_column` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Har cell par date library ko andaaza lagane dena. Wo ek hi sheet mein `17/4` ek tarah aur `3/4` doosri tarah padhti hai, aur kisi ko pata nahi chalta.

**Poore column ko parkho, aur bhejne ke din ki jaankari ka use karo.**
