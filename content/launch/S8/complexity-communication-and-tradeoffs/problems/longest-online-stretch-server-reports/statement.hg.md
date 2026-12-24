Ek app har minute ka record rakhti hai ki Ravi ka phone **online** tha ya offline. Log bahut lamba hai, isliye `m` servers me bata hua hai. Server `1` ke paas minutes ka pehla block hai, server `2` ke paas uske theek baad wala, aur aise hi aage.

Server apna log nahi bhejta. Wo apne block ke baare me sirf chaar numbers ki report bhejta hai:

- `len`: block me minutes ki ginti;
- `start`: block ke shuru me lagataar kitne minutes online the;
- `end`: block ke aakhir me lagataar kitne minutes online the;
- `best`: block ke andar kahin bhi online minutes ka sabse lamba run.

**Poore log me online minutes ka sabse lamba run batao.** Run ek block se agle blocks me ja sakta hai.

Function `longestStretch(reports)` likho (Python aur C me: `longest_stretch`) jo uski length lautaye.
