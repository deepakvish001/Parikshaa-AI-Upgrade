Port `1` se port `n` tak ka sabse accha safar batao, aur ye bhi ki utne acche kitne safar hain.

- `n` ports aur `m` one-way lanes hain. Lane `j` `u[j]` se `v[j]` jaati hai aur `gold[j]` coins deti hai, jo negative bhi ho sakta hai.
- Jahaaz **chhode hue port par kabhi wapas nahi aata**: koi cycle nahi.
- Accha matlab **sabse zyada total coins**, aur unme **sabse kam lanes**.
- Do safar alag hain agar lanes ki list alag ho. Same ports ke beech do lanes alag hain.

**Total, lanes ki ginti, aur dono wale safaron ki ginti modulo `1000000007` lautao.** Port `n` tak na pahunch sakein to `NO` print karo.

Function `bestVoyages(n, lanes)` likho (Python aur C me: `best_voyages`) jo teeno numbers lautaye.
