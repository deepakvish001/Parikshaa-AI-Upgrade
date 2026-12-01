Meera Ma'am Nagpur ke ek school me art padhati hain. Har hafte wo school ke notice board par naye notice lagati hain, aur har notice ek paper banner ke andar hota hai. Staff room ka purana dot printer ye banners **`#` ke box ki tarah print karta hai, andar `.`**.

Box ki ek chaudai `w` (har line ke characters) aur ek oonchai `h` (lines ki ginti) hoti hai:

- **Upar wali row** aur **neeche wali row** poori bhari hoti hain: `w` characters `#`.
- **Inke beech** ki har row hollow hoti hai: ek `#`, phir `w - 2` dots, phir ek `#`.

Chhote boxes bhi isi idea par chalte hain, aur wo theek aise dikhte hain:

- Agar `h = 1` ho, to upar wali row hi neeche wali row hai. Box **sirf ek poori row** hai.
- Agar `h = 2` ho, to box **do poori rows** hai aur usme koi hollow row nahi.
- Agar `w = 1` ho, to box ki har line **sirf ek `#`** hai. Agar `w = 2` ho, to hollow row `##` hai, bina dots ke.

Tumhe `t` boxes milte hain. **Har box ko line-dar-line print karo, input ke kram me.** Boxes ek ke baad ek print karo, beech me **koi khaali line nahi**.

Teen void functions likho:

- `printFullRow(w)` ek poori row print karta hai;
- `printHollowRow(w)` ek hollow row print karta hai;
- `printBox(w, h)` poora box print karta hai, aur ye baaki dono ka use kare.
