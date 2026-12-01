Nested loop ke trace table me **andar ki condition ke har check ki ek row** hoti hai. Bahar ka variable, andar ka variable, check sach hai ya nahi, aur kya hota hai, ye likho. Ye raha n = 4 ke liye Udaharan 2:

| i | j | j <= 4? | kya hota hai |
|---|---|---|---|
| 1 | 2 | haan | 1 2 chhaapo, count = 1 |
| 1 | 3 | haan | 1 3 chhaapo, count = 2 |
| 1 | 4 | haan | 1 4 chhaapo, count = 3 |
| 1 | 5 | nahi | andar wala loop khatam, i 2 banta hai |
| 2 | 3 | haan | 2 3 chhaapo, count = 4 |
| 2 | 4 | haan | 2 4 chhaapo, count = 5 |
| 2 | 5 | nahi | andar wala loop khatam, i 3 banta hai |
| 3 | 4 | haan | 3 4 chhaapo, count = 6 |
| 3 | 5 | nahi | andar wala loop khatam, i 4 banta hai |
| 4 | 5 | nahi | andar wala loop 0 baar chalta hai |

Phir `i` 5 banta hai, bahar ka check `i <= 4` fail hota hai, aur program count, 6, chhaapta hai.

Do baatein aasani se chhoot jaati hain. Pehli, har baar jab `i` badalta hai, `j` **phir se shuru** hota hai, `i + 1` se. Doosri, aakhri bahar ka round, i = 4, kuch nahi karta: `j` 5 se shuru hota hai, aur 5 <= 4 turant jhooth hai. Zero baar chalne wala andar ka loop normal hai, bug nahi.
