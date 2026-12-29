**Aisa `SearchBox` likho jo do bilkul alag engines mein se kisi ke bhi saath chale, aur unse zaroorat se zyada kabhi na maange.**

Box ko sirf ek cheez chahiye: "is word ke pehle kuch titles". Isliye `TitleSource` interface box ka apna hai: `titles(word, limit)` zyada se zyada `limit` titles deta hai, engine ke kram mein.

Engines diye hue hain aur us interface ke baare mein kuch nahi jaante:

- `WordIndex`: `lookup(word)` un sab pages ki ids deta hai jinme ye word hai, aur `titleOf(id)` ek page ka title deta hai.
- `PageServer`: `query(word, page)` titles ko `3` ke groups mein deta hai. Groups ke number `0`, `1`, `2` aur aage hain. Jis group mein `3` se kam titles hon, khaali bhi, wo aakhri hai.

Editor ka purana code `1000` titles maangta hai aur list khud kaatta hai, aur `PageServer` ke liye uske paas class nahi hai. Tumhe likhna hai:

- `IndexTitles(index)`, ek `TitleSource`: ek `lookup`, phir `titleOf` sirf pehli `limit` ids ke liye.
- `ServerTitles(server)`, ek `TitleSource`: group `0`, `1` aur aage maangta hai, aur ruk jaata hai jaise hi `limit` titles mil jaayein ya aakhri group dikh jaaye.
- `SearchBox(source, limit)`:
  - `type(word)` zyada se zyada `limit` titles deta hai. Ek letter ke word par khaali list deta hai aur kisi se nahi poochta.
  - Box ko wo aakhri word yaad rehta hai jo usne poochha tha, jawab ke saath. Wahi word phir type karo to wahi titles milte hain aur kisi se nahi poochte, chahe beech mein ek letter ka word aaya ho ya naye pages jude hon.
  - `switchTo(source)` ab se doosra source leta hai aur yaad rakha jawab bhool jaata hai.

Program `type` ki di hui har list ko khaali kar deta hai, isliye use uski apni list do jo badli ja sake. Wo engines ke saare calls ginta bhi hai, aur uske paas ek teesra `TitleSource` hai, `HouseTitles`.

Python mein naam `title_of` aur `switch_to` hain.
