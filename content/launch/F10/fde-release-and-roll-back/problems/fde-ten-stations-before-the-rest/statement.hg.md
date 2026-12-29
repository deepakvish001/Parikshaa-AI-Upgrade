Batao ki station kaunsa version chalaye, jab naye releases sirf kuch stations par jaate hain.

Ek baar ek release ek hi raat mein metro ke saare 180 stations par gaya, aur har machine ne khaali ticket chhape. Ab naya version pehle kuch stations par jaata hai.

**`version_for(station, releases)` likho.** `station` ek dict hai:

- `name`; `runs`, uska abhi ka version; `model`, ek number jo batata hai ki uski machines kitni nayi hain;
- `lane`: `"early"` (sabse pehle chahta hai), `"careful"` (sabse baad mein chahta hai) ya `"normal"`.

`releases` kisi bhi kram mein hain. Har ek mein `version`, `percent` (0 se 100), `needs_model` aur `state` hai: `"open"`, `"paused"` ya `"withdrawn"`.

Station koi release **chala sakta hai** ya nahi, ye wo pehla niyam tay karta hai jo lage:

1. Release withdrawn hai, ya `model`, `needs_model` se kam hai: nahi.
2. Station abhi yahi version chala raha hai: haan.
3. Release paused hai: nahi.
4. `percent` 100 hai: haan. `percent` 0 hai: nahi.
5. Lane `"early"` hai: haan. Lane `"careful"` hai: nahi.
6. Normal station: haan, agar `bucket(version, name)`, `percent` se **kam** hai.

`bucket` diya gaya hai. Wo version aur naam ko 0 se 99 tak ke ek pakke number mein badalta hai, isliye jo station 10 percent par andar hai wo 25 par bhi andar rehta hai, aur agle release mein doosre stations pehle aate hain.

**Wo sabse naya version return karo jo station chala sakta hai**, number dar number mila kar, ya `None` agar koi nahi.
