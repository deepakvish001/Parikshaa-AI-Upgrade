**Idea.** Zyadatar log haath me taash ke patte aise hi sort karte hain. Akela pehla item ek sorted list hai. Agla item lo, **key**. Sorted hisse me baayen chalo, aur key se bada har item 1 place daayen shift karo. Jab aisa item mile jo bada nahi, ya list ki shuruaat aa jaaye, to key ko gap me rakh do. Ab pehle 2 items sorted hain. Items 2, 3, …, n - 1 ke liye dohraao.

Loop ka vaada: step i se pehle places 0 se i - 1 sorted hain (par final nahi: baad ki key abhi bhi unke aage ja sakti hai).

**Shift, swap nahi.** Pehle key ko ek variable me save karo, phir jab tak `a[j] > key`, `a[j]` ko `a[j + 1]` me copy karo. Har shift 1 write hai. Jo version key ko kadam-kadam baayen swap karta hai wo wahi result deta hai, par har kadam par 1 ki jagah 3 writes ke saath.

**Lagbhag sorted data par ye tez kyun hai.** Har shift key ko uske aage khade 1 bade item ke paar le jaati hai. Wo pair ek inversion tha, aur shift ke baad nahi hai. Aur kuch nahi badalta. To:

- shifts ki kul ginti **inversions ki ginti ke barabar** hai, wahi number jo bubble sort ke swaps ka hai;
- har step apne shifts se 1 comparison zyada karta hai, us step ke alawa jiski key poori place 0 tak jaati hai; to comparisons ≤ shifts + (n - 1);
- time **O(n + inversions)** hai.

Sorted list me 0 inversions hain: n - 1 comparisons aur 0 shifts, O(n). Ulti list me n(n - 1)/2: O(n²). Agar har item apni sorted jagah se zyada se zyada k places door hai, to har item apne baad wale items ke saath zyada se zyada k inversions me hai, to zyada se zyada n · k inversions hain aur sort O(n · k) hai. k = 10 aur n = 2 · 10^5 ke liye ye lagbhag 2 · 10^6 steps hain: tez.

Insertion sort us turtle ko bhi sambhal leta hai jo bubble sort ko dheema karta hai: `2 3 4 5 6 1` me 5 inversions hain, to aakhri step me key 1 5 baar shift hoti hai aur kaam khatam.

**Hal kiya udaharan 3.** Mysuru ki ek librarian 6 lautayi gayi books ko shelf number se waapas lagati hai. Program books ki 4 lines par insertion sort chalata hai aur shifts, dheeme tareeke se (har pair) gine inversions, aur comparisons print karta hai. Shifts aur inversions har baar barabar hain: sorted line ke liye 0, padosi swap hon to 3, turtle ke liye 5, ulti line ke liye 15. Comparisons 5, 7, 9 aur 15 hain.
