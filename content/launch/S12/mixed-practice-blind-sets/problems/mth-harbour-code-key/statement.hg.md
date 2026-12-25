`n` ships ek island ke paas se ek ke baad ek guzarte hain, aur ship `i` signal number `a[i]` dikhata hai. Harbour master ek secret **key** `x` chunta hai, `0` se `2^30 - 1` tak ka poora number, aur apne log me `b[i] = a[i] XOR x` likhta hai.

Log me **fall** wo jagah hai jahan koi entry agli se badi ho: `b[i] > b[i+1]`. Key **calm** hai agar us se bane log me **zyada se zyada `k` falls** hon.

**`m`-vi sabse chhoti calm key batao.** Agar calm keys `m` se kam hain, to jawab `-1`.

Function `mthKey(a, k, m)` likho (Python aur C me: `mth_key`) jo ye lautaye.
