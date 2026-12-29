Ek baar ek release ek hi raat mein metro ke saare 180 stations par chala gaya, aur subah har machine ne khaali ticket chhape. Tab se naya version pehle kuch stations par jaata hai, aur theek chale to aur stations par. Har raat har station tumhare release board se poochhta hai: "Main kaunsa version chalaun?"

**`version_for(station, releases)` likho.** `station` ek dict hai:

- `name`; `runs`, wo version jo wo abhi chala raha hai; `model`, ek number jo batata hai ki uski machines kitni nayi hain;
- `lane`: `"early"` (khud pehle aana chahta hai), `"careful"` (sabse baad mein chahta hai) ya `"normal"`.

`releases` board hai, kisi bhi kram mein. Har release mein `version`, `percent` (0 se 100), `needs_model` aur `state` hai: `"open"`, `"paused"` ya `"withdrawn"`.

Station koi release **chala sakta hai** ya nahi, ye in niyamon se tay hota hai, jo pehla lage wahi faisla karta hai:

1. Release withdrawn hai, ya `model`, `needs_model` se kam hai: nahi.
2. Station abhi yahi version chala raha hai: haan.
3. Release paused hai: nahi.
4. `percent` 100 hai: haan. `percent` 0 hai: nahi.
5. Lane `"early"` hai: haan. Lane `"careful"` hai: nahi.
6. Normal station: haan, agar `bucket(version, name)`, `percent` se **kam** hai.

`bucket` diya gaya hai. Wo version aur station ke naam ko 0 se 99 tak ke ek pakke number mein badalta hai, isliye jo station 10 percent par andar hai wo 25 par bhi andar rehta hai, aur agle release mein doosre stations pehle aate hain.

Wo **sabse naya** version return karo jo station chala sakta hai, number dar number mila kar, ya `None` agar koi nahi.
