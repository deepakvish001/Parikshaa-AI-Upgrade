Class `FineRegister` likho: har member name ka ek fine amount. Naam dekhne se wo **kabhi** add na ho, par naye naam ka fine likhne par add ho.

- `int& operator[](const string& name)`: `name` ka amount, jise badal sakte hain. Naam na ho to pehle amount `0` ke saath add hota hai.
- `int operator[](const string& name) const`: `name` ka amount, ya na ho to `0`. Kuch add nahi karta.
- `int size() const`: register mein kitne naam hain.

Program `const FineRegister&` se padhta hai aur register se seedha likhta hai.
