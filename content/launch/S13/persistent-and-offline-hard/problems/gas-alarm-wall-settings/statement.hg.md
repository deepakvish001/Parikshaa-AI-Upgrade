Ek coal mine me `r` levels hain, level `1` sabse upar hai. Har level par `c` gas alarms hain, west se east tak number `1` se `c`. Level `i` ka alarm `j` gas ke `a[i][j]` units par set hai.

Naya safety rule chahta hai ki settings order me hon:

- ek level par, west se east, koi setting apne se pehle wali se chhoti na ho;
- seedha neeche, koi setting upar wale level ke usi number wale alarm ki setting se chhoti na ho.

Alarm ko kisi bhi whole number par set kar sakte ho. Level `i` ke alarm `j` ko 1 unit upar ya neeche karne ka kharcha `w[i][j]` rupaye hai, yaani `a` se `b` karne ka kharcha `w[i][j] · |a - b|` hai.

**Sabse kam kul kharcha batao jiske baad dono rules har jagah sahi hon.**

Function `leastCost(r, c, a, w)` likho (Python aur C me: `least_cost`) jo ye kharcha lautaye.
