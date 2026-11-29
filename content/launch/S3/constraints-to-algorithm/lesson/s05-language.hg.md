Ek hi algorithm har bhasha me ek hi speed se nahi chalta.

| Bhasha | Simple loops ki speed | Time kahan jaata hai |
|---|---|---|
| C++, -O2 ke saath | lagbhag 10^8 per second, aksar zyada | table isi par bani hai |
| Java | `int[]` par loops me C++ ke paas, objects ke saath dheema | JIT warm-up, boxing, dheema `Scanner` |
| Python | C++ se lagbhag 10 se 50 guna dheema | har step interpreter se hokar jaata hai |

Java code bytecode me compile hota hai. Program chalte waqt JIT compiler garam hisson ko machine code me badalta hai. Shuru ke pal dheeme chalte hain: ye hai **warm-up**. Uske baad `int[]` par loop C++ ke paas chalta hai. Bade nuksaan **boxing** (saade `int` ki jagah `Integer` object), bahut saare chhote objects, aur dheeme input se aate hain.

**Har judge par time limit same nahi hoti.** Hamare judge par Java ko C++ time limit ka lagbhag 2× milta hai. Kai doosre judge aisa nahi karte. Codeforces aur ICPC par Java ko aksar C++ jitni hi limit milti hai. To extra time par plan mat banao. Aisa Java likho jo 1× par pass ho: `ArrayList<Integer>` ki jagah `int[]`, tez input, aur 1 buffered output.

Python seekhne aur chhote n ke liye theek hai. Par n 10^6 ke paas ho to O(n log n) idea bhi Python me 1-second limit par aksar bahut dheema hota hai. Is course me hum contest code C++ aur Java me likhte hain.
