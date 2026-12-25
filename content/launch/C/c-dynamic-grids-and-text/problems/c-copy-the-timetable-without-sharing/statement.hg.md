Festival ke timetable mein `n` rows hain, har stage ki ek. Row ek word hai: har letter ek time slot ka programme hai. Organiser **copy** par badlav try karna chahta hai jabki chhapa hua timetable jaisa tha waisa rahe.

**Ye do functions likho.**

- `char **copyTimetable(char **rows, int n)` unhi `n` words wala naya timetable return karta hai. Kuch bhi shared nahi hona chahiye: ek mein letter badalna ya rows swap karna doosre mein kabhi na dikhe.
- `void freeTimetable(char **rows, int n)` is tarah bane timetable ko rows samet free karta hai.

In ke aas paas ka program likha hua hai. Wo pehla timetable banata hai, `copyTimetable` ek baar call karta hai, phir copy aur pehle wale ko badalta hai, dono print karta hai aur dono ko tumhare function se free karta hai.
