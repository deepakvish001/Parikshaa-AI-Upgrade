**Nested committees ka abhi ka result batao, aur ulta result laane ke liye kam se kam kitne members ke vote badalne padenge. Phir likhe gaye kram me har member ke liye batao ki agar wahi ek member badalne se mana kar de to kam se kam kitne badlav chahiye, ya namumkin ho jaaye to `-1`.**

Motion ek string hai, jo ek **item** hai:

- `0` ya `1` ek member hai, jo no ya yes vote deta hai;
- `k(item,item,...)` ek committee hai. Uske kam se kam **`k`** items yes hon to wo yes vote deti hai, warna no.

Jaise `2(1,0,2(0,0))` ek committee hai jise teen items me se 2 yes chahiye. Teesra item ek chhoti committee hai.

Poori string sabse bahari committee hai, aur uska vote hi result hai. Tum members ke vote badal sakte ho, har member ka ek badlav.

Function `lockedChanges(motion)` likho (Python aur C me: `locked_changes`) jo result, sabse kam badlav aur answers ki list lautaye.
