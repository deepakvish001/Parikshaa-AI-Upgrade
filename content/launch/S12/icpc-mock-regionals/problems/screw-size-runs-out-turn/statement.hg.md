**`1` se `m` tak har `k` ke liye batao ki size `1` `k`-wa khatam hone wala size ho, iski probability kya hai.**

- Ek dabbe me `m` sizes ke screws hain: size `i` ke `c_i` screws.
- Screws ek-ek karke nikaale jaate hain. Har baar dabbe me bacha har screw barabar chance se nikalta hai. Ye dabba khaali hone tak chalta hai.
- Koi size us pal **khatam** hota hai jab uska aakhri screw nikalta hai.

Har probability modulo `998244353` print karo: fraction `p/q` ko `p · q⁻¹ mod 998244353` likha jaata hai, jahan `q⁻¹` wo number hai jisse `q · q⁻¹ = 1` modulo `998244353` ho.

Function `runOutChances(c)` likho (Python aur C me: `run_out_chances`) jo `m` values lautaye.
