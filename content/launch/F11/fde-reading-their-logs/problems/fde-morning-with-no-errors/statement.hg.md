Time ke wo saare hisse dhoondo jinmein log bahut der tak khamosh raha.

Ek stock broker ke clients kehte hain ki subah unke orders "latak" gaye, par gateway ke log mein koi ERROR nahi hai. Atka hua program **kuch bhi nahi** likhta. Theek gateway kam se kam har `quiet` second mein ek line likhta hai, chahe sirf `alive`.

**`quiet_times(stamps, opens, closes, quiet)` likho.**

- `stamps`: log ki har line ka time, `"HH:MM:SS"`, time ke kram se. Time dobara aa sakta hai.
- `opens`, `closes`: sirf inke beech ki lines ginti hain, dono shaamil.

Quiet time ek line se agli line tak ka wo hissa hai jismein `quiet` second se **zyada** guzre. `opens` se pehli ginne wali line tak, aur aakhri se `closes` tak ka hissa bhi dekho. Koi line na gine to `opens` se `closes` tak ek hi hissa hai.

Quiet times ki **list return karo**, time ke kram se, har ek `{"from": "HH:MM:SS", "to": "HH:MM:SS", "seconds": n}`.

Starter mein `seconds_of("09:15:00")` diya hai: aadhi raat se ab tak ke seconds, yahan `33300`.
