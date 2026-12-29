Har ghante ek program cold storage ke changes mandi portal ko bhejta hai. Wo ek notebook mein yaad rakhta hai ki kahan tak pahuncha. Mangalwar ko portal kuch der band tha. Budhwar ko storage ke manager Mahesh ne dekha ki pyaaz ke kuch lots **kabhi** pahunche hi nahi, jabki uske baad ki har run theek khatam hui.

**`send_changes(source, portal, notebook, size)` ko theek karo.** Editor mein wahi program hai jo wahan chalta hai. Tumhari repair ke baad har change portal tak pahunchna chahiye, aur jo change portal store kar chuka hai wo dobara nahi jaana chahiye.

- `notebook.load()` saved time deta hai, shuru mein `0`. `notebook.save(time)` use likhta hai. Ek run se agli run tak bas yahi bachta hai.
- `source.changed_after(time)` wo changes lautata hai jinka `changed_at`, `time` se bada hai, sabse purana pehle. Kisi do changes ka `changed_at` barabar nahi hota.
- `portal.write(batch)` zyada se zyada `size` changes ki list bhejta hai. Portal unhe aage se store karta hai aur lautata hai ki **kitne store kiye**. Lagbhag hamesha saare. Jab uski queue bhari ho to kam, `0` bhi.
- Jab portal band ho, `portal.write` `PortalDown` raise karta hai aur kuch store nahi karta.

Changes kram se jaane chahiye, `size` ke batches mein (aakhri batch chhota ho sakta hai). Jab portal bheje hue se kam store kare, ya band ho, to ye run khatam: agli run wahin se aage badhti hai. `PortalDown` ko pakadna zaroori nahi; tumhe bulane wala program use log mein likhta hai aur ek ghante baad phir aata hai.
