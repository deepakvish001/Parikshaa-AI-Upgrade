Sort **stable** hai agar barabar keys wale items wahi order rakhein jo input me tha. Ye shabd tum library sorts ke saath mil chuke ho. Ab tum dekh sakte ho ki sort stable **kyun** hai ya nahi, ye dekhkar ki wo items ko kaise hilata hai.

**Bubble sort stable hai.** Ye sirf padosiyon ko swap karta hai, aur sirf tab jab baaya **strictly** bada ho. 2 barabar items kabhi aapas me swap nahi hote, aur koi item barabar wale item ke saath swap hue bina uske paar nahi ja sakta. To barabar items kabhi order nahi badalte.

**Insertion sort stable hai.** Key sirf apne se **strictly** bade items ke paar baayen shift hoti hai. Wo apne barabar wale pehle item par ruk jaati hai, to theek uske baad utarti hai, jaise input me thi.

**Selection sort stable nahi hai.** Iska swap ek lambi chhalaang hai. `4a 4b 3` lo, jahan 4a aur 4b barabar keys hain. Pass 1 3 dhoondhta hai aur use 4a se swap karta hai: `3 4b 4a`. Ab 4b 4a ke aage hai, aur agle passes ise waise hi chhod dete hain. Swap ne 4a ko 4b ke paar phenk diya. Tum selection sort ko stable bana sakte ho agar sabse chhote item ko swap ki jagah place i tak shift karo, par tab wo insertion sort ki tarah n(n - 1)/2 tak writes karta hai.

> **Note:** Stability `>` ya `>=` par tikti hai. Insertion sort me `a[j] >= key` likho, ya bubble sort me `>=` par padosi swap karo, to list abhi bhi sorted hai, par barabar items palat jaate hain. Sirf alag values wala test ye bug kabhi nahi dikhayega.

**3 sorts saath-saath.**

| | selection | bubble, early stop | insertion |
|---|---|---|---|
| comparisons, sorted input | n(n - 1)/2 | n - 1 | n - 1 |
| comparisons, worst case | n(n - 1)/2 | n(n - 1)/2 | n(n - 1)/2 |
| moves | zyada se zyada n - 1 swaps | har inversion par 1 swap | har inversion par 1 shift |
| time, best / worst | O(n²) / O(n²) | O(n) / O(n²) | O(n) / O(n²) |
| lagbhag sorted data par tez? | nahi | sirf turtles ke bina | haan: O(n + inversions) |
| stable? | nahi | haan | haan |
| extra memory | O(1) | O(1) | O(1) |

Kaunsa use karein? Chhote n ya lagbhag sorted data ke liye insertion sort. Jab har move bahut mehenga ho aur stability maayne na rakhe, tab selection sort, uske n - 1 swaps ke liye. Bubble sort zyadatar padosi swaps ke sawaalon ke liye hai; asal me insertion sort use hara deta hai.

**Hal kiya udaharan 4**, agle section me, 3 sorts ko barabar marks wale same student records par chalata hai aur har result ki stability jaanchta hai.
