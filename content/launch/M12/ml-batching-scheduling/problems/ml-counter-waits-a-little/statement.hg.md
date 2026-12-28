Ek ticket counter par ek clerk logon ko group mein nipataata hai, jaise model server requests ko batch mein. `size` logon ke group mein `a + c · size` milliseconds lagte hain, isliye bade group har insaan ke hisaab se saste hain. Par group bharne ke chakkar mein kisi ko bahut der nahi rukna chahiye. Clerk ye rule maanta hai.

Log `arrival` ke kram mein ek queue mein khade hote hain. Jab clerk **free** ho aur queue khaali na ho, to group us pehle pal nikalta hai jab inmein se kam se kam ek baat sach ho:

- queue mein `b` log hain (group full hai);
- sabse aage wala insaan **apne aane ke baad se** `w` ms ruk chuka hai.

Group queue ke aage se log leta hai, zyada se zyada `b`, **un sab ko jo us pal tak aa chuke hain**. Wo sab ek saath, `a + c · size` ms baad, khatam hote hain, aur clerk usi pal phir free ho jaata hai.

Baareek baatein:

- Jo theek usi pal aaye jab group nikalta hai, wo jagah ho to usi ke saath jaata hai.
- Clerk busy ho tab bhi intezaar ka time chalta rehta hai. Isliye group usi pal nikal sakta hai jab clerk free hota hai.
- Clerk aage ka nahi jaanta: aakhri log bhi tab tak rukte hain jab tak group full na ho ya `w` poora na ho.

**`finish_times(arrival, b, w, a, c)` likho.** `arrival` whole numbers ka 1-D array hai jo kabhi ghatta nahi. Har insaan ka finish time usi kram mein return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
