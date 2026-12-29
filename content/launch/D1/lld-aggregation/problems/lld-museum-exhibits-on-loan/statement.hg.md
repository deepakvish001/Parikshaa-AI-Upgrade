**`Museum` class likho**, jo apne rooms kholta hai aur unme doosre logon ke exhibits dikhata hai.

`Exhibit` interface diya hua hai: `name()` aur `value()`, uski aaj ki keemat rupaye mein. Tumhari class ke aas paas ka program exhibits banata hai, har ek ko apna alag naam deta hai, aur **keemat kabhi bhi badal sakta hai**.

`Museum()` bina rooms ke shuru hota hai:

- `openRoom(name, places)` `places` exhibits ke liye khaali room kholta hai. Us naam ka room khula ho to false.
- `show(exhibit, room, lastDay)` loan ko room mein rakhta hai; wo din `lastDay` ke ant tak reh sakta hai. Room khula na ho ya bhara ho, ya exhibit pehle se museum mein ho, to false.
- `move(exhibitName, room)` exhibit ko doosre room mein le jaata hai; uska aakhri din wahi rehta hai. Exhibit museum mein na ho, room khula na ho ya bhara ho, ya exhibit pehle se isi room mein ho, to false. Tab kuch nahi badalta.
- `value(room)` room ki aaj ki keematon ka jod deta hai, room khula na ho to `0`.
- `endDay(day)` har wo exhibit wapas deta hai jiska `lastDay` `day` ya usse pehle hai. Wo museum se chala jaata hai.
- `closeRoom(name)` room ko hamesha ke liye band karta hai aur uske saare exhibits wapas deta hai, unka aakhri din jo bhi ho. Room khula na ho to list khaali hai.

Dono lists mein **wahi objects** hote hain jo `show` ko mile the: rooms khulne ke kram mein, aur room ke andar us kram mein jisme wo us room mein aaye. Wapas diya hua exhibit baad mein phir dikhaya ja sakta hai. Band room ka naam naye room ko mil sakta hai.

Python mein methods ke naam `open_room`, `end_day` aur `close_room` hain.
