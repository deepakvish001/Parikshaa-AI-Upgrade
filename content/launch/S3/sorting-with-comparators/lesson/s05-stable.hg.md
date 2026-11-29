Sort **stable** hai agar barabar wale items input wala apna kram banaye rakhein. Ye sirf tab maayne rakhti hai jab items key par barabar hon par baaki cheezon me alag: same priority ke 2 orders, same score ke 2 students.

| Sort | Stable? | Worst case |
|---|---|---|
| C++ `sort` | nahi | O(n log n) |
| C++ `stable_sort` | haan | O(n log n) extra memory ke saath, `sort` se thoda dheema |
| Java `Arrays.sort(int[])` aur baaki primitives | zaroorat nahi: barabar ints ek jaise dikhte hain | C++ aur Java wala section dekho |
| Java `Arrays.sort(T[])`, `Arrays.sort(T[], cmp)` | haan | O(n log n) |
| Java `Collections.sort`, `list.sort` | haan | O(n log n) |

**Kab chahiye.**

- **Input ke kram ka matlab hai.** Orders samay ke hisaab se aaye aur tum priority se sort karte ho: ek priority ke andar jo pehle aaya wo pehle hi rehna chahiye.
- **Kai baar me sort.** Pehle doosri key se sort karo, phir pehli key se **stable** sort. Nateeja "pehli key, phir doosri key" hota hai, kyunki doosra pass har barabari ke andar pehle pass ka kram rakhta hai. Radix sort isi tarah kaam karta hai.
- **Ya iske bina:** aakhri key ki tarah index jodo. `(score, index)` har item ko unique banata hai, to koi bhi sort stable jawab deta hai.

**Hal kiya udaharan 4: stable sort aur 2 pass.** Priority wale 6 tasks priority se stable sort hote hain: test aur plan (dono 1) apna input kram rakhte hain, test pehle. Phir 2-pass trick: naam se sort, phir priority se stable sort, aur nateeja hai priority upar, naam upar: plan test se pehle.

> **Note:** Saade C++ `sort` par kabhi bharosa mat karo ki wo barabari ko kram me rakhega. Chhote test par shaayad rakhe aur bade par toot jaaye, kyunki 16 ya kam items ke liye libstdc++ sirf insertion sort chalata hai, jo sanyog se stable hai.
