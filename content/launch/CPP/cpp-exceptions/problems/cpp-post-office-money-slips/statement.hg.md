Gaon ka post office har money slip ki amount ek text line ki tarah type karta hai. Plus amount bheja gaya paisa hai, minus amount lautaya gaya. Kuch lines galat type hui hain.

**`std::string readSlip(const std::string& slip, long long& total)` likho.** Line ko `std::stoi` se padho, jo shuru ke spaces chhod deta hai, ek optional sign aur phir digits padhta hai, aur pehle kisi aur character par ruk jaata hai. Return karo:

- `no number`, agar `stoi` `std::invalid_argument` throw kare;
- `too big`, agar `stoi` `std::out_of_range` throw kare (number `int` mein nahi aata);
- `extra K`, agar number padha gaya par uske baad `K` characters bache hain (spaces bhi ginte hain);
- warna `ok V`, jahan `V` wo number hai. Sirf tabhi `V` ko `total` mein jodo.

Program lines padhta hai, har ek ke liye tumhara function call karta hai, aur ant mein total print karta hai.
