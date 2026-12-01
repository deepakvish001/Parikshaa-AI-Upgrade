Chalo ek "longest" window haath se chalaate hain. Ganesh Mumbai me dabbawala hai. Uske raaste me line se 8 stops hain, har ek par tiffins ka ek crate: `2 3 1 5 1 1 2 4` kg. Uski cart zyada se zyada S = 8 kg leti hai. Saath-saath ke stops ka sabse lamba run kaunsa hai jo wo ek trip me cover kar sake?

| r | in | out | window (stops) | sum | best |
|---|---|---|---|---|---|
| 0 | 2 | - | 1-1 | 2 | 1 |
| 1 | 3 | - | 1-2 | 5 | 2 |
| 2 | 1 | - | 1-3 | 6 | 3 |
| 3 | 5 | 2, 3 | 3-4 | 6 | 3 |
| 4 | 1 | - | 3-5 | 7 | 3 |
| 5 | 1 | - | 3-6 | 8 | 4 |
| 6 | 2 | 1, 5 | 5-7 | 4 | 4 |
| 7 | 4 | - | 5-8 | 8 | 4 |

Kadam 3 dekho. 5 kg ka crate sum ko 11 tak le jaata hai. 2 jaane ke baad sum 9 hai, abhi bhi 8 se upar. `while` 3 ko bhi hataata hai, aur sum 6 ho jaata hai.

Kadam 5 par sum theek 8 hai. Rule "zyada se zyada 8" hai, to window achhi hai, aur `best` 4 ho jaata hai. Kadam 7 par stops 5-8 bhi 4 hain. Ye tie hai, par program `>` use karta hai, to stops 3 se 6 hi jawab rehte hain.

Player me halke crates window ke bahar hain, aur chamakta crate abhi aaya hai. Play dabane se pehle "best" column dhak do aur khud bharo.
