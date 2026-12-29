Slow sawaal ki doosri copy model ko bhejo, jo achhi reply pehle aaye wo lo, aur copies ki ginti kam rakho.

Airline ki bag chat zyadatar tez hai, par das mein se ek reply 6 second leti hai. Dobara poochho to aksar jaldi aati hai. Copies ke paise lagte hain, aur kuch calls claim kholti hain, jo do baar kabhi nahi hona chahiye.

**Class `Hedger` likho.** Program ek object banata hai, `Hedger(after, share)`, aur ek ke baad ek sawaal ke liye `ask(line, deadline, writes)` call karta hai. Saare times sawaal shuru hone se milliseconds mein hain:

- `line.now()`: time.
- `line.start()`: ek copy bhejta hai aur uska number deta hai, 1 ya 2.
- `line.wait(until)`: kisi chalti copy ki agli reply ka intezaar karta hai. Ye `{"copy": number, "ok": ..., "text": ...}` deta hai, ya `None` agar `until` tak, use milakar, koi reply nahi aayi. Jis copy ki reply aa gayi wo khatam hai.
- `line.cancel(copy)`: chalti copy ko rokta hai.

Rules:

1. Pehli copy turant shuru karo. Do se zyada kabhi nahi hoti.
2. Doosri copy time `after` par shuru karo agar tab tak koi reply nahi aayi, ya turant agar pehli usse pehle **fail** ho jaaye. Wo allowed honi chahiye (rule 3), aur time `deadline` se pehle ka hona chahiye.
3. Wo tabhi allowed hai jab `writes` `False` ho **aur** `100 * (second copies so far + 1)` zyada se zyada `share * (questions so far)` ho. Object ki shuruaat se gino: ye sawaal bhi, aur `writes` wale bhi. `share` 10 ho to pehli doosri copy sawaal 10 par aa sakti hai.
4. Pehli reply jisme `ok` true ho, jeetti hai. Doosri copy abhi chal rahi ho to use cancel karo.
5. Fail hui reply ke baad doosri copy chal rahi ho to uska intezaar karo. Jab koi copy nahi chal rahi aur koi shuru nahi ho sakti, to jawab nahi hai.
6. Theek `deadline` par aayi reply ginti hai. Tab tak kuch na aaye to har chalti copy cancel karo, chhota number pehle.

**Jeetne wala text ya `None` return karo, jaise hi wo pakka ho.**
