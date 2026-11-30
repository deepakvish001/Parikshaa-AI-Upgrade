Indore ke Diwali mela me Gopal ek **lucky digit** stall chalata hai. Tum use apna ticket number `n` dete ho. Wo uske digits jodta hai, sum ek slate par likhta hai, aur agar sum me do ya zyada digits hain to wo phir se digits jodta hai. Jab sirf **ek digit** bachta hai, wo ruk jaata hai. Wahi digit tumhara lucky digit hai.

Wo ye bhi chillaakar batata hai ki jodne ke kitne **rounds** lage. Jaise, 9875 → 29 → 11 → 2, to lucky digit 2 hai aur 3 rounds lage.

Ek digit wale ticket ko jodne ki zaroorat hi nahi: ticket 7 se 0 rounds ke baad digit 7 milta hai.

Tumhe `t` ticket numbers milte hain. **Har ticket ke liye aakhri digit aur rounds ki ginti print karo.**

Isse do functions se likho:

- `digitSum(n)` `n` ke digits ka sum lautata hai;
- `solve(n)` `digitSum` ko baar-baar bulata hai jab tak ek digit na bache, aur digit aur rounds ki ginti print karta hai.

Ticket numbers 10^18 tak bade ho sakte hain, isliye C++ me `long long` aur Java me `long` use karo.
