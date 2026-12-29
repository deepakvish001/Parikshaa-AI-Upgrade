## Samasya

**Har raat purane system ki khabar lena, par desk ne jo theek kiya use na chhedna.**

```text
Input
1
{"start": {"name": "Sr. Leela", "phone": "7000010001"}, "days": [{"edits": {"phone": "7000010009"}, "sent": {"name": "Leela Nair", "phone": "7000010005"}}]}

Output
[{"conflicts": ["phone"], "shown": {"name": "Leela Nair", "phone": "7000010009"}}]
```

`name` purane system ke saath chalta hai. `phone` edited tha, aur teesri value aayi: conflict.

## Samasya samjho

- "Edited" koi flag nahi jo koi lagaye; ye `shown` aur `last` ka farq hai.
- Conflict ek raat ki ghatna hai, hamesha ki haalat nahi.
- Dono taraf phir ek jaisi value ho to field phir purane system ke saath chalta hai.

> **Note:** Kaunsi taraf jeetegi, ye customer ka faisla hai, aur aksar har field ka alag: phone mein desk, bank account mein purana system. Pehli line likhne se pehle poocho.

## Hal tak pahuncho

### Example 1: galat address

Purane system ne "Lane 4" bheja, desk "Lane 14" likhta hai. Aaj raat phir "Lane 4" aata hai: kuch naya nahi, isliye note nahi, aur "Lane 14" rehta hai. Ek hafte baad "Lane 40" aata hai. Ab teeno values alag hain: note, aur `last` "Lane 40" hai.

**Kyun ye example?** `shown` aur `sent` ka wahi farq ek raat chup hai aur doosri raat conflict. Dono ko sirf `last` alag karta hai.

### Brute force

Jo bhi kabhi bheja gaya uski history rakho aur aakhri do entries ko screen se milao. Chalta hai, par do values dekhne ke liye saalon ka data rakhna padta hai.

### Optimal

Har field mein `shown` ko `last` se milao. Barabar: aaj ki value lo. Alag: apni rakho, aur aaj ki value dono se alag ho to conflict likho. Phir `last` ko hamesha aaj ki value do.

## Code likho

Input padho, `sync` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) a night hai aur extra space O(1) besides the answer hai.

Aam galti: Edited field ka `last` na badalna, "kyunki humne value li hi nahi". Tab wahi khabar har raat nayi lagti hai, aur desk notes ko dekhna chhod deta hai.

**Do values farq dikhati hain, teen batati hain ki farq kisne kiya.**
