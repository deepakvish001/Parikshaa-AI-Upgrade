**Ek function `handle` likho jo tiffin app ke ek server par ek request ka jawab de, aur aisa koi step shuru na kare jiske liye samay kaafi nahi.**

Servers ek doosre ko call karte hain, aur sab tumhara `handle(server, left)` chalate hain. `left` batata hai ki caller ne kitne poore milliseconds diye hain; ye ginti `handle` shuru hote hi chalu ho jaati hai. Saare steps samay par poore hue to `True` lautao, warna `False`.

`server` kya deta hai:

- `server.steps` steps ki list hai, jo isi kram me karne hain. Step ek pair hai: `("work", need)` ya `("call", name)`.
- `server.now()` is server ki apni ghadi ka samay hai. **Servers ki ghadiyan aapas me nahi milti**, par sab ek hi raftaar se chalti hain.
- `server.work(need)` wo kaam karta hai jiska plan `need` ms ka hai. Dheeme server par zyada samay lagta hai.
- `server.call(name, given)` doosre server ko request bhejta hai aur wahan `handle` ne jo lautaya wahi lautata hai. Jaane me `server.hop` ms lagte hain, lautne me bhi.

Har step se pehle `rest` nikaalo: `left` me se wo samay ghatao jo `handle` shuru hone ke baad is server par beet chuka hai.

- **Work:** tabhi shuru karo jab `need`, `rest` se zyada na ho; barabar ho to chalega.
- **Call:** `given` hai `rest` − 2 × `server.hop`. Call tabhi karo jab `given` kam se kam 1 ho.
- Agar koi step shuru nahi ho sakta, ya call `False` lautaye, to turant `False` lautao aur aage ke steps mat karo.

Aakhri step ke baad `True` lautao agar `rest` 0 ya zyada ho. Dheema step `rest` se zyada samay le sakta hai; tab jawab `False` hai.

**Java, C++ aur JavaScript me.**

- Java: step ek `Step` hai: `step.kind()` `"work"` ya `"call"` hota hai. Work wale step me `step.need()` hai, call wale me `step.name()`. Kind ko `equals` se compare karo. Function `handle` class `Handler` ke andar hai.
- C++: step ek `Step` hai: `step.kind` `"work"` ya `"call"` hota hai. Work wale step me `step.need` hai, call wale me `step.name`.
- JavaScript: step ek array hai, `["work", need]` ya `["call", name]`.
