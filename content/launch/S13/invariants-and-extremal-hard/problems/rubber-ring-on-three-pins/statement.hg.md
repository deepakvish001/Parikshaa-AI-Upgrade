Kondapalli ka ek khilaune wala ek board bechta hai jisme `n` pins hain, sab alag jagah par. Board par dhaatu ki ek gol ring rakhi jaati hai. Use kam se kam teen pins ko chhoona chahiye. Ring ka size kuch bhi ho sakta hai, aur uska centre kahin bhi, board ke bahar bhi.

Ek bachcha number `k` bolta hai. Ring sahi hai jab

- **zyada se zyada** `k` pins ring ke strictly andar hon, aur
- **zyada se zyada** `n - 3 - k` pins uske strictly bahar hon.

Jo pins ring ko chhoote hain wo na andar hain na bahar. (Agar theek teen pins chhoote hain, to theek `k` andar hain. Zyada pins bhi chhoo sakte hain.)

Board ke baare me ek vaada: teen ya zyada pins wali kisi seedhi line ke liye baaki saare pins ek hi taraf nahi hote. (Teen pins wali line chalti hai, jab tak dono taraf pins hon.) Aise har board par 0 se `n - 3` tak har `k` ke liye sahi ring hoti hai.

**Aise teen pins dhoondho jo ek line par na hon, aur jinse guzarne wali ring sahi ho.**

Function `threePins(pins, k)` likho (Python aur C me: `three_pins`) jo aise teen pins ke numbers lautaye.
