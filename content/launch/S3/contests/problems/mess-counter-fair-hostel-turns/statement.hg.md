**Batao ki har student ko kis minute par plate milti hai.**

Student `i` (aane ke order me number) minute `a[i]` par aata hai aur hostel `h[i]` me rehta hai. Counter **ek minute me ek plate** deta hai. Har poore minute `t` par:

1. jinka arrival minute `t` hai wo sab intezaar karne walon me jud jaate hain,
2. phir, agar koi intezaar kar raha hai, to minute `t` par ek plate di jaati hai.

Plate kise milti hai:

- Jin hostels ka koi intezaar kar raha hai, unme se wo hostel chuno jise **aaj ab tak sabse kam plates** mili hain.
- Agar kai hostels barabar hain, to wo jiske sabse lambe time se khade student ka **student number sabse chhota** hai. Chune hue hostel ke usi student ko plate milti hai.
- Hostel ki plate ginti kabhi zero par wapas nahi jaati, chahe us hostel ka koi intezaar na kar raha ho.

Function `serveMinutes(a, h)` likho (Python aur C me: `serve_minutes`) jo students ke order me ye minutes lautaye.
