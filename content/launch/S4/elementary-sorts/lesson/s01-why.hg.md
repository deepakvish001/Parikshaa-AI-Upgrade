`sorting-with-comparators` me tumne library ko bulaya tha: C++ me `sort`, Java me `Arrays.sort`. Wo tez hai, O(n log n), aur tum use lagbhag har asli program me use karoge. To 3 dheeme sorts haath se kyun seekhein?

- **Interviews inke baare me poochhte hain.** "Ise library ke bina sort karo", "kya tumhara sort stable hai?", "bubble sort kitne swaps karta hai?" pehle round ke aam sawaal hain. Tumhe har ek ko yaad se, bina off-by-one ke, likhna aana chahiye.
- **Ye sikhaate hain ki loop apna vaada kaise nibhata hai.** Har sort array ka ek aisa hissa badhata hai jo pehle se sahi hai, 1 kadam ek baar me. Us vaade ko zor se bolna hi loop ko sahi saabit karne ka tareeka hai, aur tum ye binary search aur greedy me phir karoge.
- **Insertion sort sirf practice ke liye nahi hai.** Lagbhag sorted data par ye qareeb O(n) me chalta hai, aur library sorts array ke chhote tukde poore karne ke liye ise use karte hain.
- **Swaps aur shifts kuch asli cheez ginte hain.** Bubble sort jitne swaps karta hai, aur insertion sort jitne shifts karta hai, dono **inversions** ki ginti hain: aise pairs jo galat order me hain. Kai contest problems theek yahi number poochhte hain.

| sort | 1 line me idea | time |
|---|---|---|
| selection | baaki me sabse chhota dhoondho, use aage swap karo | hamesha O(n²) |
| bubble | galat order wale padosi swap karo; sabse bada ant tak tair jaata hai | O(n²), pehle se sorted ho to O(n) |
| insertion | agla item lo, bade items daayen shift karo, use gap me rakho | O(n + inversions) |

Yahan n items ki ginti hai. Ye 3 **in place** sort karte hain: inhe sirf O(1) extra memory chahiye.

> **Note:** n = 10^5 wale asli program ke liye library bulao. Wahan O(n²) sort lagbhag 5 · 10^9 comparisons karega. Ye 3 sorts chhote n ke liye, lagbhag sorted data ke liye, aur khud sorting process ke sawaalon ke liye hain.
