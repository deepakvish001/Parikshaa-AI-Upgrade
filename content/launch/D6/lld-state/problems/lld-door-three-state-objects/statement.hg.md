**`OpenState`, `ClosedState`, `LockedState` aur `Door` classes likho**, taaki darwaza apne state se pooche ki aage kya ho sakta hai.

`DoorState` class di hui hai. Usme `name()` aur chaar actions hain: `open()`, `close()`, `lock()`, `unlock()`. Action **wo state return karta hai jisme darwaza jaayega**, ya kuch nahi (`null`, Python mein `None`, C++ mein `nullptr`) jab action mana ho. Har action mana hai jab tak class kuch aur na kahe, isliye tumhari classes sirf wahi likhti hain jo allowed hai:

- `OpenState()`: naam `open` hai. `close()` closed mein le jaata hai.
- `ClosedState()`: naam `closed` hai. `open()` open mein, `lock()` locked mein le jaata hai.
- `LockedState()`: naam `locked` hai. `unlock()` closed mein le jaata hai.

`Door(start)` state object `start` se shuru hota hai aur uske paanch methods hain:

- `open()`, `close()`, `lock()`, `unlock()`: abhi ke state se ek baar poocho. Wo naya state de to darwaza use le leta hai aur `true` return karta hai. Action mana ho to darwaza apna state rakhta hai aur `false` return karta hai.
- `state()` abhi ke state ka naam return karta hai.

Kai darwaze ek saath chalte hain, har ek ka apna state hai.

Program ke paas apna chautha state hai, `JammedState(pulls)`. Wo ginta hai ki uspar `open()` kitni baar call hua, pehle walon ko mana karta hai, aur pull number `pulls` par khul jaata hai. Isliye `Door` ko aise state ke saath bhi chalna hai jiske baare mein usne kabhi suna nahi.
