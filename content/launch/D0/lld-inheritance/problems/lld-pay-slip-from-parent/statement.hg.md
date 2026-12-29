**`Employee` class aur uske children `Manager` aur `Salesperson` likho**, taaki har child parent ki pay le aur usme apna ek hissa jode.

`Employee(basic)` ke ye methods hain. `basic` ek mahine ki pay hai aur hamesha 30 ka multiple hai.

- `takeLeave(days)` bina pay wali chhutti ke din jodta hai. Ek employee ke saare din judte hain; 30 se zyada ho to 30 gine jaate hain.
- `parts()` pay ke hisson ki list deta hai, is kram mein:
  - basic hissa: `basic`, har chhutti ke din par uska teesvaan (1/30) hissa kam,
  - house hissa: basic hisse ka 20 %, neeche round karke.
- `pay()` saare hisson ka jod deta hai.
- `slip()` ek text deta hai: hisse ` + ` se jude hue, phir ` = ` aur pay, jaise `3000 + 600 = 3600`.

Children ke methods wahi hain, aur list ke ant mein ek hissa aur hai:

- `Manager(basic, team)`: `team` ke har insaan ke liye `500`.
- `Salesperson(basic, sales)`: `sales` ka 2 %, neeche round karke.

`parts()` har baar **nayi list** deta hai: jise mile wo use badal sakta hai, aur employee mein kuch nahi badalna chahiye.

Program ka apna `Director` hai, jo tumhare `Manager` ka child hai. Wo manager ke hisson ke baad `5000` ka car hissa jodta hai, aur kuch nahi. Tumhara `pay` aur `slip` uske liye bhi sahi hona chahiye.

Python mein method ka naam `take_leave` hai.
