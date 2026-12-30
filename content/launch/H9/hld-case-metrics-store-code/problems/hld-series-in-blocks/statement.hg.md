**Ek class `Store` likho jo ek courier company ke metrics rakhe: points jode, range ka sum de, purane blocks ko ek row me chhota kare, aur bataye ki alarm kab baje.**

**Point** yaani kisi ek samay (poore seconds me) ki ek value. Ek hi naam ke points milkar ek **series** banate hain. Samay `size` seconds ke blocks me baanta gaya hai: block `b` me `b × size` se `b × size + size - 1` tak ke samay hain.

Kabhi kisi ne naam me parcel ke numbers daal diye the, aur itni series bani ki memory bhar gayi. Isliye store me zyada se zyada `most` series hoti hain.

Program ek `Store(size, most)` banata hai aur ye methods call karta hai. Points samay ke kisi bhi kram me aa sakte hain, aur ek jaise points sab gine jaate hain.

- `add(name, at, value)`: point store ho jaaye to `True` lautao. Agar uska block chhota ho chuka hai, ya naam naya hai aur store me `most` series hain, to `False` lautao aur kuch mat badlo. Naam apne pehle **store hue** point se series banta hai aur hamesha series rehta hai.
- `shrink(before)`: har wo block chhota karo jo `before` tak **khatam** ho jaata hai, yaani `(b + 1) × size ≤ before`. Wo hamesha chhota maana jaata hai, chahe khaali ho, aur saari series ke liye, baad me judne wali ke liye bhi. `before` pehle ki kisi call wale se kam ho to kuch naya chhota nahi hota. Har series me chhote kiye gaye block ke points hat jaate hain aur unki jagah 1 **row** aati hai jisme unki ginti aur sum hai; points na hon to row nahi banti. 1 number lautao: poore store me ab kitne points bache hain, plus kitni rows hain.
- `total(name, start, end)`: `start ≤ at < end` wale points ka `(count, sum)` lautao. **Row aise gini jaati hai jaise uske saare points block ke pehle second par hon**: wo range me poori hai, ya bilkul nahi.
- `alarm(name, limit, minutes, now)`: `now` se pehle ke aakhri `minutes` poore minutes dekho. Minute `m` me `60 × m` se `60 × m + 59` tak ke samay hain, aur aakhri poora minute `now // 60 - 1` hai. `True` lautao agar **har** minute me, alag se dekho to, kam se kam ek point ho aur uska average (uska sum bhaag uski ginti) `limit` se upar ho. Ginti aur sum wahi hain jo `total` deta hai, rows milakar.

Anjaan naam ke liye `total` `(0, 0)` aur `alarm` `False` lautata hai.

**Java, C++ aur JavaScript me.**

- Java aur C++: `total` ek `Total` lautata hai jisme `count` aur `sum` hain; sum `long` (`long long`) hai.
- JavaScript: `total` object `{ count, sum }` lautata hai.
- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.
