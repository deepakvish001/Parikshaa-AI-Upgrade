Kai hostels ke students ek hi mess counter par khate hain. Student `i` (aane ke order me number mila hai) minute `a[i]` par aata hai aur hostel `h[i]` me rehta hai.

Counter **ek minute me ek plate** deta hai. Har poore minute `t` par:

1. jinka arrival minute `t` hai wo sab intezaar karne walon me jud jaate hain,
2. phir, agar koi intezaar kar raha hai, to minute `t` par ek plate di jaati hai.

Counter hostels ke saath fair hai, logon ke saath nahi. Jin hostels ka koi intezaar kar raha hai, unme se wo hostel chunta hai jise **aaj ab tak sabse kam plates** mili hain. Agar kai hostels barabar hain, to wo chunta hai jiske sabse lambe time se khade student ka **student number sabse chhota** hai. Chune hue hostel ke usi student ko plate milti hai.

Hostel ki plate ginti kabhi zero par wapas nahi jaati, chahe us hostel ka koi intezaar na kar raha ho.

**Batao ki har student ko kis minute par plate milti hai.**

Function `serveMinutes(a, h)` likho (Python aur C me: `serve_minutes`) jo students ke order me ye minutes lautaye.
