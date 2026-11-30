**Loop invariant** ek vaakya hai jo **har round se pehle** sach hai aur uske baad bhi sach rehta hai. Ye batata hai ki loop ne ab tak kya haasil kiya. Jod ke liye: "round i ke baad `sum` 1 + 2 + … + i hai". Sabse badi value ke liye (Udaharan 4, dry run me): "`best` ab tak padhi values me sabse badi hai".

Ye kaise madad karta hai:

- **Loop likhne me:** pehle vaakya tay karo, phir shuruaat (round 0) ko sach banao aur har round use sach rakhe.
- **Ant jaanchne me:** jab loop ruke, vaakya aur rukne ki shart milkar jawab dein. Jod wala loop round n ke baad ruke to vaakya kehta hai `sum` = 1 + … + n: bilkul jo chahiye.
- **Bug dhoondhne me:** loop trace karo aur har row ke baad vaakya jaancho. Pehli row jahan wo jhooth ho, wahi bug hai.

Formal proof ki zaroorat nahi. Comment me ek imaandaar vaakya kaafi hai, aur aksar code chalane se pehle hi off-by-one dikha deta hai.
