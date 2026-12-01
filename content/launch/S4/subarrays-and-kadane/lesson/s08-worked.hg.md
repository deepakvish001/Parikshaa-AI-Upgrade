Hal kiye udaharan 1 se 3 pichhle sections me hain. 4th apne arrays input se padhta hai, to tum apne bhi aazma sakte ho. Pehli line arrays ki ginti deti hai. Har array `n` ke roop me aata hai, phir `n` numbers.

Program sahi jawab uske dinon ke saath print karta hai. Uske bagal me wo print karta hai ki `best = 0` bug kya kehta hai.

| array | numbers | sahi jawab | bug |
|---|---|---|---|
| 1 | -1 4 -2 5 -9 3 | 7, din 2 se 4 | 7 |
| 2 | -4 -2 -7 -3 | -2, din 2 | 0 |
| 3 | -5 | -5, din 1 | 0 |
| 4 | 2000000000 2000000000 -1 2000000000 2000000000 | 7999999999, din 1 se 5 | 7999999999 |

Array 1 par bug theek lagta hai. Isiliye wo kuch random tests se bach nikalta hai. Arrays 2 aur 3 use pakad lete hain.

Array 4 me numbers 2^31 - 1 se upar hain, to 1 element ko bhi C++ me `long long` aur Java me `long` chahiye. Poora jod 8 · 10^9 ke kareeb hai.
