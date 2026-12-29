Dynamic batching simulate karo: requests (log) groups me serve hote hain, aur group tab nikalta hai jab wo bhar jaaye ya pehla kaafi ruk chuka ho. `size` logon ka group `a + c · size` milliseconds leta hai.

Log `arrival` ke order me ek queue me khade hain. Jab clerk (server) **free** ho aur queue khaali na ho, group us pehle moment par nikalta hai jab inme se kam se kam ek sach ho:

- queue me `b` log hain (group bhar gaya);
- aage wale ne **apne aane se** `w` ms intezaar kar liya.

Group queue ke aage se log leta hai, zyada se zyada `b`, **jo us moment tak aa chuke**. Sab saath me `a + c · size` ms baad khatam hote hain, aur clerk usi moment phir free ho jaata hai.

- Jo group nikalne ke theek moment par aaye, jagah ho to saath jaata hai.
- Clerk busy ho tab bhi intezaar ka time chalta hai. To group clerk ke free hote hi nikal sakta hai.
- Clerk future nahi jaanta: aakhri log bhi tab tak rukte hain jab tak group bhare ya `w` poora ho.

**`finish_times(arrival, b, w, a, c)` likho.** `arrival` kabhi na girne wale whole numbers ka 1-D array hai. Har insaan ka finish time usi order me return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
