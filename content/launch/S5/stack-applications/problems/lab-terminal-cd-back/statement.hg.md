Folders root `/` wala tree hain, aur tum `/` me shuru karte ho. `q` commands process karo:

- `cd <path>`: jao. Path folder names, `.` aur `..` hain jo `/` se jude hain. Shuru me `/` ho to root se (`/` akela root), warna abhi wale folder se. Naam us folder me neeche jaata hai (wo hota hai); `.` wahin; `..` upar, aur root par wahin.
- `cd -`: us folder me wapas jao jahan aakhri `cd` (koi bhi `cd`, `cd -` bhi) se theek pehle the. Bilkul shuru me wo folder `/` hai.
- `pwd`: poora path print karo, jaise `/home/ravi`, ya `/`.

**Har `pwd` par current folder print karo.**

`changeDir(path)` aur `printDir()` likho (Python aur C me: `change_dir`, `print_dir`). Path hazaaron gehra ho sakta hai aur 100000 commands, isliye har `cd` par poora path copy karna bahut slow hai.
