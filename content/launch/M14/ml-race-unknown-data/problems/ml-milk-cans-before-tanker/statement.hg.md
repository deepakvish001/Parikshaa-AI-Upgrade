Ek gaon ki dairy mein har milk can tanker mein khaali hone se pehle teen meters se guzarta hai. Har meter 0 se 999 tak ka ek poora number dikhata hai. Phir can par `1` (wapas bhejo) ya `0` (le lo) ka nishaan lagta hai.

Tumhe `n` purane cans ki readings aur nishaan milte hain, aur `m` naye cans ki sirf readings. **Har naye can ko uska nishaan do.**

Dairy apne data ke baare mein itna bata sakti hai:

- Sahi nishaan sirf teen readings par tika hai. Rule kisi ke paas likha hua nahi hai, aur purane clerk ka kehna hai ki ek meter par "thoda zyada" nishaan palat sakta hai, aur thoda aur zyada use wapas palat sakta hai.
- 100 mein se lagbhag 15 purane nishaan galat likhe gaye the, random tareeke se. Naye cans ki jaanch unke **sahi** nishaan se hoti hai.
- Kisi din koi meter zyadatar chhote numbers dikhata hai, aur kisi din koi ek hi number par atka rehta hai. Kabhi kabhi teeno sirf 20 ke multiples dikhate hain.
- Poore din mein 36000 purane aur 36000 naye can hote hain, aur tanker rukta nahi: time limit 6 seconds hai.

File ka score uske saare cases ke saare naye cans par ek saath nikalta hai:

$$\text{score} = 100 \cdot \frac{\text{new cans with the right mark}}{\text{all new cans}}$$

File tab accept hoti hai jab $\text{score} \ge \text{bar}$. Bar file ki pehli line mein likha hai: poore din ke liye 92, aur jin files mein ek case mein zyada se zyada 1500 purane can hain unke liye 80 ya kam.

**`mark_cans(old, marks, new)` likho.** `old` ek `(n, 3)` whole-number array hai, `marks` 0 aur 1 ka 1-D array, `new` ek `(m, 3)` array. `new` ke kram mein `m` nishaan return karo, har ek 0 ya 1. Cases ka aapas mein koi rishta nahi. Koi bhi tareeka chalega.
