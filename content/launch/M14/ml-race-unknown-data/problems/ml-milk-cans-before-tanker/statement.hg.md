Teen meter readings se **har nayi milk can par** `1` (wapas bhejo) ya `0` (le lo) lagao, kuch galat marks wali purani cans se seekh kar.

**`mark_cans(old, marks, new)` likho.** `old` `(n, 3)` whole numbers (readings 0 se 999), `marks` 0 aur 1 ka 1-D, `new` `(m, 3)`. `new` ke order mein `m` marks return karo. Cases independent hain. Koi bhi method chalega.

Data ke baare mein:

- Sahi mark sirf teen readings par depend karta hai. Rule kisi ke paas nahi, aur ek meter par "thoda zyada" mark palat sakta hai, aur thoda aur zyada wapas.
- 100 mein se lagbhag 15 purane marks galat hain, random. Nayi cans **sahi** marks se jaanchi jaati hain.
- Kuch din ek meter zyadatar chhote numbers dikhata hai, kuch din ek hi number par atka rehta hai. Kabhi teeno sirf 20 ke multiples.
- Poore din mein 36000 purani aur 36000 nayi cans hain, aur time limit 6 seconds.

Saare cases ki saari nayi cans par:

$$\text{score} = 100 \cdot \frac{\text{new cans with the right mark}}{\text{all new cans}}$$

$\text{score} \ge \text{bar}$ par accept. Bar file ki pehli line mein: poore din ke liye 92, har case mein 1500 tak purani cans wali files ke liye 80 ya kam.
