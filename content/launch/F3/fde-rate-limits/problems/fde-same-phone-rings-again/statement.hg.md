Baadh mein teen office ek hi voice call service se gaon walon ko phone karte hain: dam, district aur block. Nadi ke paas ka ek kisaan shikayat karta hai: "Mera phone das minute mein paanch baar baja. Teesri call ke baad maine uthana band kar diya." Offices ek rule tay karte hain: **ek phone par lagataar kinhi `span` seconds mein zyada se zyada `most` calls**, phone koi bhi kare. Call se pehle saare offices ek hi gate se poochte hain.

**Class `CallGate(most, span)` likho**, do methods ke saath:

- `ask(phone, now)`: kya is phone par second `now` par call ho sakti hai? Haan, to call turant hoti hai: use note karo aur `0` return karo. Nahi, to utne second return karo jitne baad gate haan kahega, agar beech mein aur kuch na ho. Refuse hua ask call nahi hai aur note nahi hota.
- `dropped(phone, at)`: network batata hai ki is phone par second `at` ko ki gayi call kabhi baji hi nahi. Us call ko bhool jao, taaki wo ginti mein na rahe. Agar is phone par second `at` ko kai calls hui thi, to unme se ek ko bhoolo. Ek bhi na ho to kuch mat karo.

Second `x` par ki gayi call second `x` se `x + span - 1` tak ginti mein hai. Second `x + span` par wo ginti mein nahi rehti.
