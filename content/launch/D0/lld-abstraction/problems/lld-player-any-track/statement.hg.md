**`PlainTrack`, `RunTrack` aur `StepTrack` naam ke tracks aur `Player` class likho**, taaki player har track ko ek hi tarah bajaye aur kabhi na dekhe ki wo kaise rakha hai.

Note ek poora number hai, aur ek note ek second bajta hai. `Track` interface diya hua hai: `seconds()` track ki lambai deta hai, aur `noteAt(second)` us second ka note, ginti `0` se. Player sirf wahi seconds poochta hai jo hain.

- `PlainTrack(notes)`: list mein har second ka note hai.
- `RunTrack(packed)`: list mein jode hain, ek note aur wo kitne second chalta hai. `60 3 64 1` aise bajta hai: `60 60 60 64`.
- `StepTrack(first, steps)`: pehla note, phir har agle second ke liye note kitna upar ya neeche jaata hai. `60` aur steps `2 -1` aise bajte hain: `60 62 61`. Steps ki list khaali ho sakti hai.
- `Player()` bina track ke shuru hota hai:
  - `load(track)` ek track lagata hai, uski shuruaat par.
  - `play(count)` agle `count` notes ki list deta hai aur aage badhta hai. Ant ke paas kam milte hain; ant par, ya bina track ke, list khaali hai.
  - `left()` batata hai kitne second abhi baje nahi, bina track ke `0`.
  - `rewind()` track ki shuruaat par wapas jaata hai.

**Do players ek hi track ek saath baja sakte hain**, har ek apni jagah par. Tumhari classes ke aas paas ke program ka apna ek track bhi hai, `LoopTrack`, jo kisi doosre track ko dohrata hai.

Python mein method ka naam `note_at` hai.
