Hostel mess ke gate par register mein ek saved token hai aur scanner doosra padhta hai. Warden jaanna chahta hai ki JavaScript mein dono values kitni milti hain.

**Function `compare(saved, given)` likho** jo return kare:
- `same` agar `saved === given` true hai;
- `loose` agar `===` false hai par `saved == given` true hai;
- `different` agar dono false hain.

Value number, string, `true`, `false`, `null` ya `undefined` hoti hai. String mein sirf digits, spaces, `.` aur `-` hote hain, ya wo khaali hoti hai; do spaces lagataar kabhi nahi aate. Function ke aas paas ka program likha hua hai.
