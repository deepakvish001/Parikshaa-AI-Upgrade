**`User` aur `ChatRoom` classes likho**, taaki members room ke zariye baat karein aur ek doosre ko kabhi apne paas na rakhein.

Do interfaces diye hue hain. `Member` ke paas `name()` aur `receive(from, text)` hai. `Room` ke paas neeche ke chaar methods hain.

`ChatRoom()` ek `Room` hai aur khaali shuru hota hai:

- `join(member)`: member ko sabke baad andar leta hai. Agar wo naam room mein pehle se hai to `false` deta hai aur kuch nahi badalta.
- `leave(name)`: member ko bahar karta hai. Us naam ka koi room mein na ho to `false`.
- `broadcast(from, text)`: bhejne wale ko chhodkar har member par `receive` call karta hai, join hone ke kram mein, aur ginti return karta hai. Bhejne wala room mein na ho to kisi ko nahi milta aur jawab `0` hai.
- `whisper(from, to, text)`: sirf `to` par `receive` call karta hai. Dono mein se koi room mein na ho, ya dono ek hi hon, to `false`.

`User(name, room)` ek `Member` hai; banane se wo join nahi hota:

- `say(text)` aur `tell(to, text)` wahi return karte hain jo uske room ke `broadcast` aur `whisper` dete hain.
- `inbox()` ab tak mile saare messages deta hai, sabse purana pehle, har ek `from:text`. Program us list ko badal sakta hai; user par asar nahi hona chahiye.

Program ka apna ek `Member` hai, `Bot`, aur apna ek `Room` bhi. Bot **receive karte waqt hi** room ko call karta hai: `ping` par wapas `pong` whisper karta hai, `bye` par nikal jaata hai. Broadcast un sab tak jaata hai jo uske shuru hote waqt room mein the.
