Complaint sorter ka version 2 apna test paas kar chuka hai. Rukmini, jo Mysuru ki ek food delivery ka desk chalati hai, phir bhi use ek saath sabke liye nahi chahti: "Pehle sau mein se paanch ko do. Mere log use sudhaarein. Phir thoda aur." Jab bhi sorter galat queue chunta hai, desk par koi us complaint ko haath se sahi jagah le jaata hai, aur ye moves gine jaate hain. Friday aur Saturday ko desk bhara rehta hai, isliye Saturday ya Sunday ki subah kisi ko kuch naya nahi chahiye.

**`open_slowly(desk, steps, need, limit)` likho.** Ye din ek ke baad ek chalata hai. `steps` percent mein shares hain, jaise `[5, 20, 50, 100]`. `desk` tumhe diya gaya hai:

- `desk.days_left()` batata hai ki kitne din chalaane baaki hain.
- `desk.weekday()` agle chalne wale din ka weekday hai: 0 Monday hai, 6 Sunday.
- `desk.run_day(share)` us din ko is share ke saath chalata hai aur `{"seen": ..., "moved": ...}` lautata hai: version 2 ne us din kitni complaints sort ki, aur unme se kitni haath se hataayi gayi.

Pehla din `steps[0]` ke saath chalta hai. Har din ke baad `seen` aur `moved` ko **us step ke shuru hone se ab tak ke saare dinon** par jodo, aur agle din ka share tay karo:

1. `need` se kam seen: abhi kuch kehna jaldi hai, share wahi rakho.
2. Warna, agar seen mein se `limit` percent se **zyada** hataayi gayi: share 0 hai, agle din se ant tak.
3. Warna agle step par jao, aur ginti naye sire se shuru hoti hai. Aakhri step par ho to wahin raho aur ginti jaari rakho.
4. Par Saturday ya Sunday ke liye share kabhi **upar** nahi jaata. Tab ek din aur wahi rakho; step ki ginti chalti rehti hai, aur agli shaam unhi niyamon se phir tay karo.

Saare din chalao, aur wo share return karo jo aakhri din ke baad wale din par lagta.
