**`Append`, `Cut` aur `Editor` classes likho**, taaki editor chalte chalte naye commands seekh sake.

`Step` diya hua hai, jisme do text hain, `name` aur `word`, aur `EditorCommand` interface:

- `name()`: jis naam se command bulaya jaata hai.
- `run(text, word)`: naya text return karta hai.

Tumhare do commands:

- `Append()`, naam `append`: `text` ke baad `word` jodkar deta hai.
- `Cut()`, naam `cut`: `text` ka wo hissa deta hai jo `word` ki pehli jagah se pehle hai. `word` na mile to `text` poora rehta hai.

`Editor()` khaali text aur bina commands ke shuru hota hai:

- `install(command)`: true return karta hai. Us naam ka command pehle se installed ho to false, aur purana wala rehta hai.
- `remove(name)`: command hata diya to true, us naam ka koi na ho to false.
- `run(steps)`: `Step` ki list. Agar **har** naam installed hai to steps kram se chalte hain, har ek pichhle ke chhode text par, aur true milta hai. Koi naam installed na ho to false, aur **ek bhi command nahi chalta**.
- `text()`: abhi ka text.
- `names()`: installed naam alphabetical kram mein.
- `unknown()`: wo naam jo `run` ko nahi mile, har ek ek baar, usi kram mein jisme pehli baar nahi mile. Mana hui list ke saare gayab naam ginte hain. Us naam ka command install hote hi naam list se hat jaata hai; baad mein phir na mile to aakhir mein aata hai.

Return hui dono lists program ki hain: wo unhe badal sakta hai, aur tumhare editor par asar nahi hona chahiye.
