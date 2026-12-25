Ek electricity board ke `n` poles hain. Pole `1` substation par hai. Baaki har pole `i` se ek cable, `length[i]` metre ka, pole `parent[i]` tak jaata hai, jo substation ke ek kadam paas hai.

Pole `u` se pole `v` wale route par kahin fault ki report aayi hai. Test box sirf **isi route ke kisi pole** par lag sakta hai (ends `u` aur `v` bhi ginte hain). **Wo pole batao jahan se `u` tak ki cable doori aur `v` tak ki cable doori ek doosre ke sabse kareeb ho.** Agar do poles barabar achhe hon, to jo `u` ke paas hai wo lo.

Aisi `q` reports ka jawab do. Function `testPoles(n, parent, length, queries)` likho (Python aur C me: `test_poles`) jo har report ke liye ek pole lautaye.
