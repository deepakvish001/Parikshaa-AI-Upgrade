Post office ka counter har line mein ek command likhta hai. Fields `;` se alag hote hain. Field ke shuru aur ant ke spaces nahi gine jaate. Khaali fields bhi fields hain. Teen commands hain:

- `POST;name;pin;grams`
- `HOLD;pin;days`
- `CANCEL;pin`

**`int parse_command(char *line, struct Command *cmd)` likho.** Tum `line` badal sakte ho. Is order mein check karo aur pehla lagne wala code return karo:

1. pehla field theek `POST`, `HOLD` ya `CANCEL` nahi hai
2. us command ke liye fields ki ginti galat hai
3. kharab name: 1 se 15 characters, sirf letters aur spaces
4. kharab pin: theek 6 digits, pehla `0` nahi
5. kharab number: sirf digits, shuru mein zero chal sakte hain; grams 1 se 35000, days 1 se 30

Sab theek ho to `cmd` bharo aur `0` return karo: `kind` `POST` ke liye 1, `HOLD` ke liye 2, `CANCEL` ke liye 3; `name` sirf `POST` use karta hai; `number` mein grams ya days. Structure aur `main` likhe hue hain.
