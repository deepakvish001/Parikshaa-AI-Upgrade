Tumhe aane ke order me `n` log milte hain. Har insaan ek record hai jisme do fields hain: **naam** aur **umar**.

**Pehli line par sabse badi umar wale ka naam, aur doosri line par sabse chhoti umar wale ka naam print karo.**

Agar kai logon ki sabse badi umar barabar ho, to jo **pehle** aaya use print karo. Sabse chhote ke liye bhi yahi niyam hai. Sirf ek insaan ho, ya sabki umar barabar ho, to dono lines par ek hi naam print hota hai.

Har insaan ko ek record ki tarah rakho: C++ me `struct Person`, Java me `static class Person`. Phir **ek** function likho jo ek hi pass me **dono** indexes dhoondhe:

- `oldestAndYoungest(people)` sabse bade insaan ka index aur sabse chhote insaan ka index wapas deta hai. C++ me ye do `int&` parameters `old` aur `young` bharta hai; Java me `new int[]{old, young}` lautata hai; Python me `old, young` lautata hai; JavaScript me `[old, young]` lautata hai.

Starter code input pehle se padh leta hai aur dono naam print karta hai.
