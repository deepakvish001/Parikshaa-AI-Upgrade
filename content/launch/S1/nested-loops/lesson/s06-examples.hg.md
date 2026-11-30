**Udaharan 4: kisi khaas baat wale pairs.** 1 se n tak ke alag numbers ke wo pairs gino jinka sum theek s hai. Ye triangle loop aur ek `if` hai: har pair ek baar dekho, aur jo test pass karein unhe gino. n = 10 aur s = 12 ke liye pairs hain (2, 10), (3, 9), (4, 8) aur (5, 7), isliye ye 4 chhaapta hai. (6, 6) nahi gina jaata, kyunki dono numbers alag hone chahiye, aur `j = i + 1` kabhi `i == j` nahi deta.

Is chapter ke paanchon udaharan:

| Udaharan | Section | Input | Output | Kya sikhata hai |
|---|---|---|---|---|
| 1 | bahar aur andar ka loop | `3 4` | 3 by 4 grid | andar wala loop har round poora chalta hai |
| 2 | triangle range | `4` | 6 pairs, phir `6` | `j = i + 1` har pair ek baar deta hai |
| 3 | kitna kaam hua | `5` | `25 15 10` | counter se rounds gino |
| 4 | yahi section | `10 12` | `4` | khaas baat wale pairs |
| 5 | dry run (neeche) | `13` | `2 3` | flag se dono loops se niklo |

Har ek ko Studio me chalao. Phir chhote badlaav karo aur pehle andaaza lagao:

- Udaharan 2 me `j = i + 1` ko `j = i` karo. Ab (1, 1), (2, 2) jaise pairs bhi aate hain, aur n = 4 ke liye count 10 ho jaata hai.
- Udaharan 1 me `cout << "\n";` ko andar wale loop me le jao. Ab har number apni alag line par aata hai.
