Blocks me bante log me online minutes ka sabse lamba run sirf har block ki chhoti report se nikaalo.

Log har minute ka record hai ki phone **online** tha ya offline. Wo `m` servers me bata hai: server `1` ke paas minutes ka pehla block, server `2` ke paas uske theek baad wala, aise hi aage. Har server apne block ke sirf chaar numbers bhejta hai:

- `len`: block me minutes ki ginti;
- `start`: block ke shuru me lagataar kitne minutes online the;
- `end`: block ke aakhir me lagataar kitne minutes online the;
- `best`: block ke andar online minutes ka sabse lamba run.

**Poore log me online minutes ka sabse lamba run return karo.** Run ek block se agle blocks me ja sakta hai.

Function `longestStretch(reports)` likho (Python aur C me: `longest_stretch`) jo uski length lautaye.
