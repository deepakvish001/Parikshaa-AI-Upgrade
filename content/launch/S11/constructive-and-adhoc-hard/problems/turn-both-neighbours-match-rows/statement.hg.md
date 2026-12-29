Picks ki aisi list do jo string `s` ko `t` bana de, ya batao ki koi list aisa nahi kar sakti.

- `n` boards row me hain, har ek `1` (thappa) ya `0` (saada) dikhata hai.
- Sirf ek kaam: **aisa board `i` chuno jo sire par na ho aur `1` dikhata ho, aur dono padosi** `i−1` aur `i+1` **palat do**. Board `i` nahi badalta.

List sabse chhoti hona zaroori nahi, par zyada se zyada `200000` picks. Aisi koi bhi list chalegi.

Function `matchRows(s, t)` likho (Python aur C me: `match_rows`). **Chune places kram me return karo, ya na ho sake to kuch nahi (Python `None`, C `-1`).** C me unhe `picks` me likho aur ginti lautao.
