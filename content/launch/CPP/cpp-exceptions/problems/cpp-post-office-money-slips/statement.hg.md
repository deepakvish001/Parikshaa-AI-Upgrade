`std::string readSlip(const std::string& slip, long long& total)` likho: ek money slip par type ki hui amount padho, galat type hui ho to batao kya bigda, aur sahi amounts `total` mein jodo. Plus amount bheja gaya paisa hai, minus amount lautaya gaya.

Line ko `std::stoi` se padho, jo shuru ke spaces chhod deta hai, ek optional sign aur phir digits padhta hai, aur pehle kisi aur character par ruk jaata hai. Return karo:

- `no number`, agar `stoi` `std::invalid_argument` throw kare;
- `too big`, agar `stoi` `std::out_of_range` throw kare (number `int` mein nahi aata);
- `extra K`, agar number padha gaya par uske baad `K` characters bache hain (spaces bhi ginte hain);
- warna `ok V`, jahan `V` wo number hai. **Sirf tabhi** `V` ko `total` mein jodo.

Program har line ke liye tumhara function call karta hai aur ant mein total print karta hai.
