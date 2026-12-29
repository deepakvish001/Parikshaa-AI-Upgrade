Editor mein diye **`send_changes(source, portal, notebook, size)` ko theek karo**: har change portal tak pahunche, aur jo change portal store kar chuka hai wo dobara na jaaye.

Program har ghante chalta hai. Wo cold storage ke changes mandi portal ko bhejta hai aur notebook mein rakhta hai ki kahan tak pahuncha. Portal kuch der band tha, aur tab se kuch lots **kabhi** pahunche hi nahi, jabki baad ki har run theek khatam hui.

- `notebook.load()` saved time deta hai, shuru mein `0`. `notebook.save(time)` use likhta hai. Ek run se agli run tak aur kuch nahi bachta.
- `source.changed_after(time)` wo changes lautata hai jinka `changed_at`, `time` se bada hai, sabse purana pehle. Kisi do changes ka `changed_at` barabar nahi hota.
- `portal.write(batch)` zyada se zyada `size` changes ki list bhejta hai. Portal unhe aage se store karta hai aur lautata hai ki **kitne store kiye**: lagbhag hamesha saare, par queue bhari ho to kam, `0` bhi.
- Jab portal band ho, `portal.write` `PortalDown` raise karta hai aur kuch store nahi karta.

Rules:

1. Changes kram se bhejo, `size` ke batches mein. Aakhri batch chhota ho sakta hai.
2. Jab portal bheje hue se kam store kare, ya band ho, to ye run khatam. Agli run wahin se aage badhti hai.
3. `PortalDown` ko pakadna zaroori nahi: tumhe bulane wala program use log karta hai aur ek ghante baad phir aata hai.
