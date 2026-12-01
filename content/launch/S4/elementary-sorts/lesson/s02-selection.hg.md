**Idea.** Poori list dekho, sabse chhota item dhoondho, aur use place 0 me swap karo. Ab place 0 final hai. Places 1 se n - 1 dekho, sabse chhota dhoondho, use place 1 me swap karo. Aise hi chalte raho. Pass i ke baad places 0 se i me i + 1 sabse chhote items order me hain, aur wo phir kabhi nahi hilte.

**Haath se.** `29 10 14 37 13` sort karo:

| pass | dekho | sabse chhota | swap | baad ki list |
|---|---|---|---|---|
| 1 | places 0 se 4 | 10, index 1 par | 0 aur 1 | 10 29 14 37 13 |
| 2 | places 1 se 4 | 13, index 4 par | 1 aur 4 | 10 13 14 37 29 |
| 3 | places 2 se 4 | 14, index 2 par | koi nahi | 10 13 14 37 29 |
| 4 | places 3 se 4 | 29, index 4 par | 3 aur 4 | 10 13 14 29 37 |

n - 1 = 4 passes hain. Aakhri item ko pass nahi chahiye: jab 4 items jagah par hain, to 5th bhi hai.

**Ginti.** Pass 1 4 baar compare karta hai, pass 2 3 baar, aur aise hi: 4 + 3 + 2 + 1 = 10. Aam taur par ye (n - 1) + (n - 2) + … + 1 = n(n - 1)/2 comparisons hain, **input chahe jo ho**. Pehle se sorted list ki bhi utni hi keemat hai. Isliye selection sort best case me bhi O(n²) hai.

Swaps achha hissa hain: har pass me zyada se zyada 1, to kul zyada se zyada n - 1. Yahan sirf 3. Jab item hilana mehenga ho, jaise bhaari box ya slow memory me write, tab kam swaps maayne rakhte hain.

**Code.** 2 loops. Bahar wala `i` wo place hai jo bhara ja raha hai. Andar wala `j` baaki ko scan karta hai aur sabse chhote ka index `m` yaad rakhta hai. Scan ke baad `a[i]` aur `a[m]` swap karo. `<=` nahi, `<` use karo, taaki barabar items me pehla jeete. `m == i` par swap chhodna optional hai; isse swap ki ginti ke alawa kuch nahi badalta.

**Hal kiya udaharan 1.** Ranchi ka ek cricket coach 6 batters ko runs se rank karta hai, **sabse zyada pehle**. Ye wahi sort ulta hai: har pass baaki ka **maximum** chunta hai. Program har pass print karta hai, phir comparisons aur swaps. Ye 2 baar chalta hai: ek mili-juli list par, aur ek aisi list par jo pehle se sabse zyada pehle hai. Dono 15 comparisons karti hain, kyunki 6 · 5 / 2 = 15. Mili-juli list ko 3 swaps chahiye aur sorted ko 0, par scan ka kaam barabar hai.
