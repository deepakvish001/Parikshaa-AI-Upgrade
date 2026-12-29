Ek stock broker ke clients kehte hain ki aaj subah unke orders kai minute "latak" gaye. Broker ke IT wale ne gateway ke log mein ERROR shabd dhoonda. "Kuch nahi," wo kehta hai. "Gateway theek tha."

Par jo program atak gaya ho wo error nahi likhta. Wo **kuch bhi nahi** likhta. Jab gateway theek hota hai, wo kam se kam har `quiet` second mein ek line likhta hai, chahe sirf `alive`.

**`quiet_times(stamps, opens, closes, quiet)` likho.**

- `stamps` mein log ki har line ka time hai, `"HH:MM:SS"` mein, time ke kram se. Kai lines ka time ek jaisa ho sakta hai.
- Sirf `opens` se `closes` tak ka time maayne rakhta hai, dono shaamil. Log mein usse pehle aur baad ki lines bhi ho sakti hain: wo nahi ginte.

Quiet time ek line se agli line tak ka wo hissa hai jismein `quiet` second se **zyada** guzre. `opens` se pehli ginne wali line tak ka hissa, aur aakhri ginne wali line se `closes` tak ka hissa, dono isi tarah dekhe jaate hain. Agar koi line nahi ginti, to `opens` se `closes` tak ka poora time ek hi hissa hai.

Ek list return karo, har quiet time ka ek dict, time ke kram se: `{"from": "HH:MM:SS", "to": "HH:MM:SS", "seconds": n}`.

`seconds_of("09:15:00")` starter mein diya hai: wo aadhi raat se ab tak ke seconds deta hai, yahan `33300`.
