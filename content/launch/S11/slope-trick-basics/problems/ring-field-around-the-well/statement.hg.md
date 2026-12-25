Latur ke paas ek farm me kuen ke chaaron taraf `n` plots ek **circle** me hain. Plot `i`, plot `i+1` ke bagal me hai, aur plot `n`, plot `1` ke bagal me. Plot `i` abhi `a_i` cm height par hai.

Tractor har plot ko ek nayi whole-number height `h_i` deta hai. Padosi plots me zyada antar nahi ho sakta: har `i < n` ke liye `|h_i - h_{i+1}| ≤ g_i`, aur `|h_n - h_1| ≤ g_n`. Ek plot ko 1 cm badalne me `1` unit diesel lagta hai.

**Sabse kam kul diesel batao**, yaani `|h_i - a_i|` ka sabse chhota sum.

Function `ringCost(a, g)` likho (Python aur C me: `ring_cost`) jo ye kharch lautaye.
