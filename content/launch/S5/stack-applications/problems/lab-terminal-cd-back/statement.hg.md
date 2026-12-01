Jaipur ke ek school ki computer lab me purane terminal par sirf do commands hain jo Class 9 use kar sakti hai. Iyer sir ek aisa program chahte hain jo bataye ki student aakhir kahan pahuncha. Folders root `/` wala ek tree banate hain. Shuru me student `/` me hai.

Tumhe `q` commands milte hain, har line par ek:

- `cd <path>`: doosre folder me jao. Path folder names, `.` aur `..` ko `/` se jodkar banta hai.
  - Agar wo `/` se shuru ho, to root se shuru hota hai; warna abhi ke folder se. Akela path `/` matlab root.
  - Ek name us naam wale folder me ek level neeche jaata hai. Har naam wala folder maujood hai.
  - `.` wahin rehta hai. `..` ek level upar jaata hai; root par `..` root par hi rehta hai.
- `cd -`: us folder me wapas jao jisme tum aakhri `cd` (koi bhi `cd`, `cd -` bhi) se theek pehle the. To lagaatar do `cd -` tumhe wahin le aate hain jahan se shuru kiya. Bilkul shuruaat me wo pichhla folder `/` hai.
- `pwd`: abhi ke folder ka poora path print karo, jaise `/home/ravi`, ya root ke liye `/`.

**Har `pwd` ke liye abhi ka folder print karo.**

Do functions likho: `changeDir(path)` aur `printDir()` (Python aur C me: `change_dir`, `print_dir`). Ek path das hazaaron folders gehra ho sakta hai aur 100000 commands ho sakte hain, isliye har `cd` par poora path copy karna (`cd -` ke liye yaad rakhne ko) bahut dheema hai.
