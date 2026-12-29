**`LostNotice`, `MatchNotice` aur `NoticeBoard` classes likho**, taaki ek hi board kisi bhi tarah ke notice padhkar suna sake.

`Notice` interface diya hua hai. Usme ek method hai, `text()`: is notice ke liye jo line sunayi jaati hai.

- `LostNotice(item, room)`: iska text `lost <item>, ask in room <room>` hai.
- `MatchNotice(home, away, hour)`: iska text `match <home> vs <away> at <hour>` hai.
- `NoticeBoard()` khaali shuru hota hai aur uske do methods hain:
  - `pin(notice)` board par ek notice lagata hai. Wahi shabd do baar lag sakte hain, tab wo do baar sunaye jaate hain.
  - `announce()` saare notices ke text ek list mein return karta hai, **jis kram mein wo lage the**. Khaali board ke liye list khaali hai. Notice board par bane rehte hain.

Tumhari classes ke aas paas ke program ke paas apni ek teesri kism hai, `ExamNotice`. Wo use baaki sab ki tarah hi tumhare board ko deta hai, isliye `NoticeBoard` ye na pooche ki notice kis class ka hai. **`ExamNotice` ka text din beetne par badalta hai**: `announce()` ko usi waqt ka text dena hai.

Kai boards ho sakte hain, aur har ek ke paas sirf apne notice hote hain.
