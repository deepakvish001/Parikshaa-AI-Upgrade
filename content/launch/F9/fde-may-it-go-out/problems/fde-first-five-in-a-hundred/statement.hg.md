Naye complaint sorter ko steps mein rollout karo: har din ke baad tay karo ki agle din use complaints ka kitna share mile.

Rukmini, jo ek food delivery ka desk chalati hai, use pehle sau mein se paanch complaints dena chahti hai, phir aur. Jab wo galat queue chunta hai, desk ke log complaint ko haath se hataate hain.

**`open_slowly(desk, steps, need, limit)` likho.** `steps` percent mein shares hain, jaise `[5, 20, 50, 100]`. `desk` tumhe diya gaya hai:

- `desk.days_left()`: kitne din chalaane baaki hain.
- `desk.weekday()`: agle chalne wale din ka weekday, 0 Monday se 6 Sunday tak.
- `desk.run_day(share)`: us din ko is share ke saath chalata hai aur `{"seen": ..., "moved": ...}` lautata hai: naye version ne kitni complaints sort ki, aur unmein se kitni haath se hataayi gayi.

Pehla din `steps[0]` ke saath chalta hai. Har din ke baad `seen` aur `moved` ko **maujooda step shuru hone se ab tak ke saare dinon** par jodo. Phir agle din ka share tay karo:

1. `need` se kam seen: share wahi rakho.
2. Warna, seen mein se `limit` percent se **zyada** hataayi gayi: share 0 hai, agle din se ant tak.
3. Warna agle step par jao aur ginti naye sire se shuru karo. Aakhri step par ho to wahin raho aur ginti jaari rakho.
4. Saturday ya Sunday ke liye share kabhi **upar** nahi jaata. Ek din aur wahi rakho, ginti jaari rakho, aur us din ke baad phir tay karo.

Saare din chalao. **Wo share return karo jo aakhri din ke baad wale din par lagta.**
