Detective ke paas `n` sealed tips hain, number `1` se `n`. Har tip ek suspect ka naam leti hai, aur detective unhe khol nahi sakta. Ek machine sirf do tips compare karti hai: `same(i, j)` true deta hai agar tips `i` aur `j` ek hi suspect ka naam lete hain.

Koi suspect **main suspect** hai agar **aadhe se zyada** tips us suspect ka naam lein.

**Main suspect ka naam lene wali kisi bhi ek tip ka number lautao, ya -1 agar koi main suspect nahi.** Tum `same` ko zyada se zyada `floor(3 * n / 2)` baar bula sakte ho; ek bhi zyada call par program `Too many questions` likh kar band ho jaata hai.

Program phir tumhari tip me likha suspect print karta hai, to har sahi tip se ek hi output aata hai.

Function `findTip(n)` likho (Python aur C me: `find_tip`).
