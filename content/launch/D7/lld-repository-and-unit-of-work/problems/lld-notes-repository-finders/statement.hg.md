**`NoteRepository` class likho**, jo hostel board ke notes memory mein rakhti hai aur unhe logon ke apne shabdon se dhoondhti hai: note kisne likha, kis baare mein hai, kitne stars hain.

`Note` class di hui hai: `id`, `author`, `topic` aur `stars`, jo badal sakta hai.

- `NoteRepository()` khaali shuru hoti hai.
- `save(note)` note ko uski `id` par rakhta hai. Jaani hui `id` ho to purana note badal jaata hai.
- `byId(id)` note deta hai, ya kuch nahi jab `id` wahan na ho.
- `remove(id)` note nikaalta hai aur true deta hai, ya false jab wo wahan na ho.
- `writtenBy(author)` aur `aboutTopic(topic)` milte hue notes ki list dete hain.
- `starredAtLeast(stars)` kam se kam itne stars wale notes deta hai, sabse zyada stars pehle.

**Kram.** Notes usi kram mein rehte hain jisme unki ids aayi. Badla hua note apni jagah rakhta hai. Jo note nikal kar phir save hua, wo sabse aakhir mein hai. Barabar stars par bhi yahi kram hai.

**Repository ko sirf `save` aur `remove` badalte hain.** Program save karne ke baad apna note badalta hai, tumse mile notes badalta hai aur tumse mili lists khaali karta hai. Jab tak wo phir `save` na kare, isme se kuch nahi dikhna chahiye.

"Kuch nahi" Python mein `None`, Java aur JavaScript mein `null`, C++ mein khaali `optional<Note>` hai. Python mein methods `by_id`, `written_by`, `about_topic` aur `starred_at_least` hain.
