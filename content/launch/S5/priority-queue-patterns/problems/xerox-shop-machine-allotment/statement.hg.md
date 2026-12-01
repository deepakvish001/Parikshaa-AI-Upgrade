Semester exams se pehle Indore me college gate ke bahar wali xerox shop din bhar bhari rehti hai. Use chalane wale Sameer bhaiya ke paas `m` photocopy machines hain, `1` se `m` tak numbered. Students print jobs laate hain: job `j` minute `s[j]` par aata hai aur ek machine ko `d[j]` minute busy rakhta hai.

Sameer bhaiya kram ke maamle me sakht hain:

- Jobs apne **aane ke minute** ke kram me serve hote hain. Agar do jobs ek hi minute me aayein, to **chhote job number** wala pehle jaata hai. (Input me jobs minute se sorted **nahi** hain.)
- Jab kisi job ki baari aaye, agar uske aane ke minute par ek ya zyada machines free hain, to wo **sabse chhote number wali free machine** leta hai.
- Agar har machine busy hai, to job us machine ka **intezaar** karta hai jo **sabse pehle** free hoti hai (agar kai ek hi minute me free hon, to chhote number wali), aur usi minute shuru hota hai.

Jo machine minute `x` par free hoti hai, wo minute `x` par naya job shuru kar sakti hai. Ek baar job shuru ho gaya, to wo apni machine par khatam tak chalta hai.

**Har din ke liye teen numbers print karo: saare jobs ka kul waiting time, aakhri job khatam hone ka minute, aur wo machine jisne sabse zyada jobs print kiye.** Ek job ka waiting time uske shuru hone ka minute minus aane ka minute hai. Agar kai machines ne barabar, sabse zyada jobs print kiye, to sabse chhota machine number print karo.

Kul `t` din (test cases) hain. Function `runShop(m, s, d)` likho (Python aur C me: `run_shop`) jo ek din ke teen numbers lautaye. `10^5` tak jobs aur `10^5` machines ke saath, har job ke liye har machine dekhna bahut dheema hai. Kul waiting time `2147483647` paar kar sakta hai, isliye 64-bit integers lo.
