Canal tree ke un channels ko gino jin par capacity se zyada load hai.

- `n` gaon `n - 1` channels se jude hain. Paani gaon `1` par aata hai.
- Gaon `i` ko har din `need[i]` units chahiye. Channel `j` din me zyada se zyada `cap[j]` units le ja sakta hai.
- Gaon ka paani gaon `1` se ikalaute raaste se jaata hai. Isliye channel **usse hokar paani paane wale sab gaon** ki zaroorat le jaata hai.
- Total capacity se **zyada** ho to channel **overloaded** hai. Barabar ho to theek hai.

**Overloaded channels ki ginti lautao.**

Function `overloaded(n, need, u, v, cap)` likho jo ye count lautaye.
