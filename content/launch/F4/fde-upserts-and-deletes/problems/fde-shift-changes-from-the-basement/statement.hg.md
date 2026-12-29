Ek staffing agency hospitals mein ward assistants bhejti hai. Coordinators phone par shifts badalte hain, aksar basement mein jahan signal nahi hota. Har phone signal milne par apne messages bhejta hai, isliye wo hum tak **kisi bhi kram mein aate hain, aur kuch do baar**. Pichhle hafte ek cancel ho chuki night shift shaam aath baje phir board par thi, aur ek assistant do ghante ka safar karke bekaar mein pahunchi.

Shift ka har badlav use naya, zyada bada `version` deta hai. Message in do mein se ek hota hai:

- `{"shift": "SH-1", "version": 3, "start": "20:00", "worker": "W7"}`: is version mein poori shift kaisi hai (jab tak kisi ne shift li nahi, `worker` `null` hai);
- `{"shift": "SH-1", "version": 4, "cancelled": true}`: is version mein shift cancel hai.

**`shift_board(messages)` likho**, jahan `messages` aane ke kram mein list hai. Message tabhi gina jaata hai jab uska version **us shift ke pehle aaye har version se bada** ho. Baaki sab ignore hote hain. Cancel hui shift board par nahi hoti, par usse bhi bada version use wapas la sakta hai.

Do keys wala dict return karo:

- `board`: ant mein board par jo shifts hain, unse `{"start": ..., "worker": ...}` tak ka dict;
- `ignored`: kitne messages ignore hue.
