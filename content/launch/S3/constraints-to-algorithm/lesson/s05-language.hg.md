Ek hi algorithm har bhasha me ek hi speed se nahi chalta.

| Bhasha | Simple loops ki speed | Time kahan jaata hai |
|---|---|---|
| C++, -O2 ke saath | lagbhag 10^8 per second, aksar zyada | table isi par bani hai |
| Java | `int[]` par loops me C++ ke paas, objects ke saath dheema | JIT warm-up, boxing, dheema `Scanner` |
| Python | C++ se lagbhag 10 se 50 guna dheema | har step interpreter se hokar jaata hai |

Java ka JIT compiler program chalte waqt garam hisson ko machine code me badalta hai, isliye shuru ke pal dheeme hote hain: ye hai **warm-up**. Uske baad `int[]` par loop C++ ke paas chalta hai. Bade nuksaan **boxing** (saade `int` ki jagah `Integer` object) aur dheeme input se aate hain.

**Har judge par time limit same nahi hoti.** Hamare judge par Java ko C++ time limit ka lagbhag 2× milta hai. Codeforces aur ICPC par Java ko aksar C++ jitni hi limit milti hai. To extra time par plan mat banao. Aisa Java likho jo 1× par pass ho: `ArrayList<Integer>` ki jagah `int[]`, tez input, aur 1 buffered output.

Python chhote n ke liye theek hai, par n 10^6 ke paas ho to usme O(n log n) bhi aksar bahut dheema hota hai.
