Meena Jaipur ke ek mele me bangles bechti hai. Uski tray me 3 rang mile hue hain, 0 (laal), 1 (hara) aur 2 (sunehra) likhe hue. Use pehle laal, phir hare, phir sunehre chahiye, 1 pass me aur bina doosri tray ke. Ye **three-colour partition** hai, jise Dutch national flag problem bhi kehte hain.

3 pointers array ko 4 hisson me baant dete hain:

| hissa | kya hai |
|---|---|
| `a[0..low-1]` | 0s, final |
| `a[low..mid-1]` | 1s, final |
| `a[mid..high]` | abhi nahi dekha |
| `a[high+1..n-1]` | 2s, final |

`low = mid = 0` aur `high = n - 1` se shuru karo. Jab tak `mid <= high`, `a[mid]` dekho:

- **0:** ise `a[low]` se swap karo. Phir `low` aur `mid` dono badhao.
- **1:** ye pehle se sahi hisse me hai. `mid` badhao.
- **2:** ise `a[high]` se swap karo, aur `high` ghatao. `mid` ko **mat** badhao. `high` se aayi value abhi dekhi nahi gayi.

`low` ke saath swap ke baad `mid` kyun badh sakta hai? Cell `a[low]` pehle dekha ja chuka hai, to usme 1 hai, ya wo khud `a[mid]` hai. Dono haalat me `mid` par aane wali value wahin ki hai.

Har kadam andekha hissa 1 se chhota karta hai: zyada se zyada n kadam, O(n) time aur O(1) extra memory. Kisi bhi value p ke aas-paas yahi split ("chhota", "barabar", "bada") 3-way quicksort chalata hai.
