Udaharan 1 se 3 un sections me hain jo wo sikhaate hain. Yahan wo 4th ke saath ek saath hain, taaki tum 1 chuno aur use dobara chalao.

| program | section | kya banata hai | khud ko kaise check karta hai |
|---|---|---|---|
| udaharan 1: sum product ke barabar | chhote n haath se | n − 2 ones, phir 2 aur n | n ≤ 5 ke liye brute force, n ≤ 1000 ke liye checker, ek galat jawab reject |
| udaharan 2: ek sum aur ek xor | impossible | x, d, d ya -1 | brute force saare 1681 pairs par invariants se milta hai |
| udaharan 3: standard tukde | standard tukde | n = 8 ke liye 5 tukde | har tukda n = 2..500 ke liye check |
| udaharan 4: koi number doosre ko divide nahi karta | ye section | n + 1, ..., 2n | `#ifdef LOCAL` aur `java -ea` ke neeche ek self-test |
| dry-run program | dry run | n = 7 ke liye zig-zag | ginti, values, signs |

**Hal kiya udaharan 4: koi number doosre ko divide nahi karta.** 1 se 2n tak ke n alag integers print karo jinme se koi doosre ko divide na kare. Chhote n haath se: n = 1 ke liye number 2 (ya 1). n = 2 ke liye numbers 3 4 (2 3 bhi chalta hai, par 2 4 nahi). n = 3 ke liye numbers 4 5 6. Pattern: upar wala aadha lo, n + 1 se 2n. Proof: agar n + 1 ≤ a < b ≤ 2n, to b ≤ 2n < 2n + 2 ≤ 2a. To b a aur 2a ke theek beech hai, aur wo a ka multiple nahi ho sakta.

Checker pichhle section ka order follow karta hai. Pehle ginti aati hai, phir range 1..2n, phir `seen` se dohraav, aur sirf tab property. Property ke liye wo har pair ko compare nahi karta, jisme n² steps lagte. Wo har v ke multiples 2v, 3v, ... 2n tak chalta hai aur `seen` se poochhta hai. Isme lagbhag 2n · (1 + 1/2 + 1/3 + ...) steps lagte hain, jo O(n log n) hai. Wo wajah text ki tarah return karta hai, jaise "2 divides 4" ya "9 is repeated".

Input 7 ke saath dono programs 8 9 10 11 12 13 14 print karte hain. C++ ko `g++ -DLOCAL` se compile karo, ya Java ko `java -ea Main` se chalao, aur line "self-test: all ok for n = 1..300, 4 bad answers rejected" pehle aati hai, error stream par. Judge sirf jawab dekhta hai.

**Pehle andaaza lagao.** Udaharan 1 me brute force n = 4 ke liye kya print karta hai? 1 jawab, 1 1 2 4. Udaharan 2 me x = 0 aur s = 6 ke liye kya print hota hai? 0 3 3. Udaharan 3 me zig-zag n = 5 ke liye kya deta? 1 3 2 5 4.

**Inhe badlo.** Udaharan 1 me andaaze ko n − 1 ones aur phir n kar do: sum 2n − 1 ban jaata hai aur product n, aur loop "999 failed" print karta hai. Udaharan 2 me rule se `x <= s` hata do: brute force ab x = 6, s = 4 jaise pairs par alag kehta hai, aur ginti 1681 se neeche gir jaati hai. Udaharan 4 me iski jagah 1..n banao: self-test n = 2 par rukta hai, jahan 1 2 ko divide karta hai.
