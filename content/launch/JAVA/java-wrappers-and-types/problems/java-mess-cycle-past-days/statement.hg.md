Hostel mess `m` din ka menu baar baar chalata hai. Din `0` round `0` ka pehla din hai, aur uska slot `0` hai. Din `0` se `m-1` tak round `0` hai, agle `m` din round `1`. Din `0` se **pehle** ke din negative hain: din `-m` se `-1` tak round `-1` hai.

**Do methods likho.** `static int roundOf(int day, int m)` us `day` ka round return karta hai. `static int slotOf(int day, int m)` uska slot return karta hai, `0` se `m-1` tak.

Program har poochhe gaye din ke liye dono print karta hai.
