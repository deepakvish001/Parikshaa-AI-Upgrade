4 hal kiye udaharan un sections me hain jinhe wo sikhaate hain. Yahan wo saath-saath hain, taaki tum 1 chun kar dobara chala sako.

| udaharan | section | sawaal | kya dikhata hai |
|---|---|---|---|
| 1: scooter | check function | zyada se zyada k charging stops wali sabse chhoti range | greedy check jo jitni der se ho sake charge karta hai, `lo` = sabse lamba gap, `F F F T T T` row, check ke liye dheema scan |
| 2: k-th root | range aur overflow | x^k ≤ N wala sabse bada x, N 10^18 tak | `[0, N]` par last true, capped power jo kabhi overflow nahi hota, 60 probes |
| 3: water tanks | minimise the maximum | k tanks tak sabse chhoti sabse lambi walk | ek baar sort, pehle unserved ghar se d metres daayen tank, har split ke khilaaf check |
| 4: tea stalls | maximise the minimum | zyada se zyada k stalls band karke sabse bada sabse chhota gap, input se padha | last true, end wala plaza, closings ke har set par brute force |

**Inhe kaise use karein.** Run dabane se pehle output ka andaaza lagao. Hal kiye udaharan 1 me road 2 ke points `0 12 30 37 55 68 90 101 120` hain aur k = 3: sabse chhoti range ka andaaza lagao. Program kehta hai 35, legs 0 se 30, 30 se 55, 55 se 90 aur 90 se 120 ke saath. Hal kiye udaharan 3 me k = 1 ke saath andaaza lagao ki akela tank kahan jaata hai: 3 aur 60 ke beech, 32 par, 29 ki walk ke saath.

**Hal kiye udaharan 4 ka input badlo.** Ye T padhta hai, phir har highway ke liye L, n aur k aur n stall positions. k = 0 try karo: kuch band nahi ho sakta, aur jawab jaisa hai waisa sabse chhota gap hai. k = n try karo: har stall band ho sakta hai, aur jawab L hai. Aise stalls try karo jo road ke 1 end par bheed lagaate hain, jaise 100 ki road par `1 2 3 4` aur k = 2: km 100 wala plaza door hai, to 2 closings bheed wale end par jaati hain.

Har program ek aakhri line print karta hai jo uske jawabon ko ek doosre, dheeme tareeke se compare karti hai. Agar tum program badlo aur wo line `no` kahe, to check ya range galat hai. Code dobara padhne se pehle pata karo kaunsa.
