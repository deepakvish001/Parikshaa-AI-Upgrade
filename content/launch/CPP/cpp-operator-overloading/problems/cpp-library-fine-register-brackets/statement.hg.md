Ek library mein fine ka ek register hai, har member ke naam ka ek amount. Naam sirf dekhne se wo register mein **kabhi** add nahi hona chahiye, par naye naam ka fine likhne par add hona chahiye.

**Class `FineRegister` likho** jismein ye members hon:
- `int& operator[](const string& name)`: `name` ka amount, jise badla ja sake. Jo naam nahi hai wo pehle amount `0` ke saath add hota hai.
- `int operator[](const string& name) const`: `name` ka amount, ya naam na ho to `0`. Ye kuch add nahi karta.
- `int size() const`: register mein kitne naam hain.

Class ke aas paas ka program `const FineRegister&` se padhta hai aur register se seedha likhta hai.
