**Ek class `Store` likho jo ek courier company ke metrics rakhe: points jode, range ka sum de, purane blocks ko ek row me chhota kare, aur bataye ki alarm kab baje.**

**Point** ek value hai, poore seconds wale kisi samay par. Ek hi naam ke points milkar ek **series** banate hain. Samay `size` seconds ke blocks me kata hai: block `b` me `b × size` se `b × size + size - 1` tak ke samay hain.

Kabhi kisi ne naam me parcel ke numbers daal diye the, aur laakhon series ne memory bhar di. Isliye store me zyada se zyada `most` series hoti hain.

Program ek `Store(size, most)` banata hai aur ye methods call karta hai. Points samay ke kisi bhi kram me aa sakte hain, aur kai points ka naam aur samay ek ho sakta hai; sab gine jaate hain.

- `add(name, at, value)`: point store ho jaaye to `True` lautao. Agar uska block chhota ho chuka hai, ya naam naya hai aur store me `most` series hain, to `False` lautao aur kuch mat badlo. Naam apne pehle **store hue** point se series banta hai aur hamesha series rehta hai.
- `shrink(before)`: saari series ke liye har wo block chhota karo jo `before` tak **khatam** ho jaata hai, yaani `(b + 1) × size ≤ before`. Wo hamesha chhota rehta hai, chahe usme koi point na raha ho. Har series me chhote block ke points ki jagah unki ginti aur sum wali 1 **row** aa jaati hai; points nahi to row nahi. Lautao ki poore store me ab kitne points aur rows hain.
- `total(name, start, end)`: `start ≤ at < end` wale points ka `(count, sum)` lautao. **Row aise gini jaati hai jaise uske saare points block ke pehle second par hon**: wo range me poori hai, ya bilkul nahi.
- `alarm(name, limit, minutes, now)`: `now` se pehle ke aakhri `minutes` poore minutes dekho. Minute `m` me `60 × m` se `60 × m + 59` tak ke samay hain, aur aakhri poora minute `now // 60 - 1` hai. `True` lautao agar unme se **har** minute me kam se kam ek point ho aur value ka average `limit` se upar ho. Rows yahan bhi `total` wale niyam se gini jaati hain.

Anjaan naam ke liye `total` `(0, 0)` aur `alarm` `False` lautata hai.
