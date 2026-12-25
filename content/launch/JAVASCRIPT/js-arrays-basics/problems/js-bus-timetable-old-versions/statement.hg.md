Ek depot apne timetable ka har version rakhta hai. Timetable routes ka array hai, aur route ek object `{ no, stops }` hai jisme `stops` stop names ka array hai.

**`changeStop(routes, r, s, name)` likho** (`r` aur `s` `0` se gine jaate hain). Ye wo timetable return karta hai jisme route `r` ka stop `s` `name` hai. Rules:
- Jo timetable aapko mila, aur uske andar ki har cheez, **jaisi thi waisi rahe**.
- Jo route nahi badalta wo naye timetable mein **wahi ek object** ho, copy nahi.
- Agar us stop ka naam pehle se yahi hai, to `routes` ko hi return karo.

Aapke function ke aas paas ka program har change kisi bhi purane version se shuru karta hai. Har change ke baad wo print karta hai ki naya array mila ya nahi, aur kitne routes pehle wale hi object hain. Ant mein wo har version print karta hai.
