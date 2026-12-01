Chalo frequency window haath se chalaate hain. Indore me Nisha ke mithai counter par 8 trays hain: `LJLBPBBJ` (laddoo, jalebi, barfi, peda). Ek gift box saath-saath ki 4 trays leta hai. Har box ko mithai ki kitni kismein milti hain?

| i | in | out | baad ke counts (L J B P) | kinds | chhapa |
|---|---|---|---|---|---|
| 0 | L | - | 1 0 0 0 | 1 | |
| 1 | J | - | 1 1 0 0 | 2 | |
| 2 | L | - | 2 1 0 0 | 2 | |
| 3 | B | - | 2 1 1 0 | 3 | trays 1-4: 3 kinds |
| 4 | P | L | 1 1 1 1 | 4 | trays 2-5: 4 kinds |
| 5 | B | J | 1 0 2 1 | 3 | trays 3-6: 3 kinds |
| 6 | B | L | 0 0 3 1 | 2 | trays 4-7: 2 kinds |
| 7 | J | B | 0 1 2 1 | 3 | trays 5-8: 3 kinds |

Kadam 0 se 3 pehli window build karte hain. Pehli line i = 3 par chhapti hai, jab `i >= k - 1`.

Kadam 4 dekho. Ek L jaata hai, par uska count 2 se 1 hota hai, to `kinds` nahi girta. Peda naya hai, to `kinds` 4 tak badhta hai. Kadam 5 par J jaata hai aur uska count 0 ho jaata hai, to `kinds` girta hai, jabki 2nd barfi kuch nahi jodti. Kadam 6 par aakhri L jaata hai: 2 kinds.

Player me halki trays window ke bahar hain, aur chamakti tray abhi aayi hai. Play dabane se pehle "kinds" column dhak do aur khud bharo.
