Hal kiye udaharan 1 se 3 har sort ke section me hain. Yahan wo **hal kiye udaharan 4** ke saath saath-saath hain, jo apna input padhta hai, to tum apne records aazma sakte ho.

| udaharan | sawaal | ye kya dikhata hai |
|---|---|---|
| 1: Ranchi ke batters | runs se rank, sabse zyada pehle | selection kisi bhi 6 items par 15 comparisons karta hai; swaps 3 ya 0 |
| 2: Howrah ke coaches | padosi swaps se sort | early stop: sorted ho to 1 pass; turtle phir bhi 5 leta hai |
| 3: Mysuru ki books | books waapas order me lagao | har baar shifts = inversions; comparisons ≤ shifts + 5 |
| 4: Kota tuition list | records sort karo, barabar wale order me rakho | selection barabar walon ka order todta hai; bubble aur insertion rakhte hain |

**Hal kiya udaharan 4.** Kota ki ek tuition teacher apne students ko marks se list karti hai, sabse kam pehle, taaki wo dekhe ki madad kise pehle chahiye. Barabar marks wale students sign-up order me rahein. Input me n, phir n lines hain jinme naam aur marks hain. Program har record ko uski input position `order` deta hai, 3 copies banata hai, har sort se 1 copy sort karta hai, aur 3 results print karta hai. Result stable hai agar barabar marks wale har 2 padosiyon ki `order` values badhti hon.

Sample me 6 students hain: Asha 72, Bilal 72, Chitra 58, Dev 65, Esha 81, Farid 65. 3 sorts marks ko order me rakhte hain. Par selection sort Bilal ko Asha se pehle print karta hai. Pass 1 me usne sabse chhoti Chitra ko Asha se swap kiya, aur Asha Bilal ke peeche kood gayi. Baad ke passes ne use phir hilaya, par kabhi uske aage waapas nahi. Bubble aur insertion sort Asha ko pehle print karte hain, jaise input me.

Apna aazmao: barabar marks wale 3 students aur ant me 1 kam mark, ya har student ke same marks. Saare 3 results kab stable hote hain?

> **Note:** C++ me `swap(a[i], a[m])` 2 poori `Rec` values swap karta hai. Java me array `Rec` objects ke references rakhta hai, to temp variable wala 3-line swap sirf references hilata hai, khud objects ko kabhi nahi. `a.clone()` references ka array copy karta hai, jo yahan kaafi hai kyunki koi sort record nahi badalta.
