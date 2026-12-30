**Ek class `Watch` likho jo heartbeats dekh kar bataye ki doodh ka har cold room `up` hai, `suspected` hai ya `down`.**

Gaon ka network dheema hai, isliye heartbeat der se, ulte kram me ya dobara aa sakti hai. Har heartbeat me `sent` hota hai, yaani wo second jab wo room se nikli. **Sirf `sent` gina jaata hai, pahunchne ka samay kabhi nahi.**

Program ek `Watch(rooms, suspect, down, back)` banata hai, jahan `rooms` naamon ki list hai. Wo in methods ko call karta hai. `now` seconds me hai aur kabhi peeche nahi jaata.

- `beat(now, room, sent)`: ek heartbeat pahunchti hai. Kuch mat lautao.
- `state(now, room)`: room ki state lautao.

**Down nahi hai.** Har room aise shuru hota hai jaise usne 0 par heartbeat bheji ho. Uski chuppi `now` minus ab tak pahuncha sabse bada `sent` hai. Chuppi `suspect` ya zyada ho to wo `suspected` hai, usse kam ho to `up`. Jab chuppi `down` tak pahunchti hai, room theek usi second (sabse bada `sent` plus `down`) `down` ho jaata hai, chahe koi na pooche. Us second me ya uske baad pahunchi heartbeat use rok nahi sakti.

**Down hai.** Jis second wo down hua use `D` kaho. Uske baad ginti 0 se shuru hoti hai, aur sirf wahi heartbeats gini jaati hain jinka `sent` `D` se bada hai, aur ek hi `sent` ek hi baar gina jaata hai. Room tab tak `down` rehta hai jab tak aisi heartbeat na pahunche jiske baad ye dono baatein sach hon:

- kam se kam `back` alag heartbeats gini ja chuki hain;
- `now` minus sabse bada gina hua `sent`, `suspect` se kam hai.

Tab wo down nahi rehta, aur uski chuppi usi sabse bade `sent` se naapi jaati hai.

**Java, C++ aur JavaScript me.**

- `rooms` Java me `List<String>` hai, C++ me `vector<string>` aur JavaScript me array.
- `state` har language me state ko text me lautata hai: `up`, `suspected` ya `down`.
