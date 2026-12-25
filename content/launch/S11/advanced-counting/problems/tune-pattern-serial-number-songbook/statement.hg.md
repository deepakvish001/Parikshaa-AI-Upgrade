Ek gaon me lok geeton ka register hai. Ek gaane me `n` lines hain, aur har line kisi dhun par gaayi jaati hai. Register ko isse matlab nahi ki kaun si dhun hai. Use sirf isse matlab hai ki **kin lines ki dhun same hai**.

Isliye har gaana ek **pattern** ki tarah likha jaata hai: pehli line ki dhun ko `1` kehte hain. Line dar line chalte hue, har pehli baar suni dhun ko agla number milta hai, aur dohraayi gayi dhun apna number rakhti hai. Jaise dhunein `8 3 8 5` ka pattern `1 2 1 3` hai.

Register me **length `n` ke saare possible patterns** dictionary order me likhe hain: jahan do patterns pehli baar alag hote hain wahan chhota number pehle aata hai. Pehle pattern ka serial number `1` hai.

**Ek gaane ki dhunein di gayi hain. Uske pattern ka serial number modulo `1000000007` batao.**

Function `patternRank(n, tune)` likho (Python aur C me: `pattern_rank`) jo ye number lautaye.
