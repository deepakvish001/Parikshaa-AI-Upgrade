4 hal kiye udaharan un sections me hain jinhe wo sikhaate hain, predicate program ke saath. Yahan wo saath-saath hain, taaki tum 1 chun kar dobara chala sako.

| udaharan | section | sawaal | kya dikhata hai |
|---|---|---|---|
| 1: Pune bakery | first aur last occurrence | ek minute ka first, last aur count; ek window ke orders | functions ki tarah `firstTrue` aur `lastTrue`, bina special case ke count 0, `lower_bound`, `upper_bound`, `partition_point` |
| 2: gate passes | rotated array, repeats | ghoome roll me search; repeats | sorted half, first true ki tarah turn, repeat fix aur uska O(n) worst case |
| 3: ghat road | peak aur bitonic | road ka top; zigzag temperatures me peak | first true ki tarah peak, default n − 1, ye kisi bhi array par kyun chalta hai |
| 4: 2 sections | partition binary search | input se padhi 2 sorted lists ka median | split (i, j), predicate `B[j - 1] <= A[i]`, odd aur even totals |
| predicate program | predicate ki soch | k buses wala pehla minute | `long` ke saath 10^18 tak minutes par search, aur `partition_point` |

**Inhe kaise use karein.** Run dabane se pehle output ka andaaza lagao. Hal kiye udaharan 1 ke liye 47 ka first aur last index khud likho: 11 aur 13. Hal kiye udaharan 2 ke liye socho ki ek-pass search ko 61 ke liye kitne probes chahiye; program kehta hai 3. Hal kiye udaharan 3 ke liye andaaza lagao ki search temperatures ka kaunsa peak dhoondhta hai; wo index 7 wala 31 hai, pehla peak 21 nahi.

**Hal kiye udaharan 4 ka input badlo.** Ye n aur A padhta hai, phir m aur B. `0`, ek khaali line, phir `3` aur `5 9 11` try karo: A khaali hone par search i ki 1 value wali range par chalta hai, aur median 9 hai. Barabar values ki 2 lists try karo, jaise `100 100 100` aur `100 100 101`: median 100 hai, kyunki beech ki 2 values dono 100 hain. Aisi lists try karo jahan poora A poore B se chhota ho: split ya to poora A leta hai ya kuch nahi, aur range ke ends par defaults apna kaam karte hain.

Har program ek line print karta hai jo uske jawabon ko ek doosre, dheeme tareeke se check karti hai. Agar tum program badlo aur wo line `no` kahe, to tumne koi invariant toda hai. Code dobara dekhne se pehle pata karo kaunsa.
