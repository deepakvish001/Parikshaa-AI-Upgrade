Batao ki log ke times gateway ki ghadi par cutoff se pehle the ya nahi, jabki har machine ki apni ghadi hai.

Ek stock broker apne **gateway** ki ghadi par 09:08:00 tak orders leta hai. Ek order der se aaya kehkar refuse hua, par exchange link ka log 09:07:59.900 kehta hai. Sahi kaun hai? Bharosa sirf ek baat par hai: **koi message bheje jaane se pehle nahi pahunchta.** Raaste ka time pata nahi, wo 0 bhi ho sakta hai.

**`judge_times(messages, asked, cutoff)` likho.** Saare times aadhi raat se poore milliseconds hain.

- `messages`: `{"from": "gateway", "to": "link", "sent": 1000, "got": 990}`. `sent` bhejne wale ki ghadi par hai, `got` lene wale ki. Dono mein se ek hamesha gateway hai.
- `asked`: `{"machine": "link", "at": 1005}`, us machine ki ghadi ka time.
- `cutoff`: gateway ki ghadi ka ek time.

Machine ka **offset**: ek hi pal mein uski ghadi ka time minus gateway ki ghadi ka time. Ye poora number hai, negative bhi ho sakta hai. Gateway ka apna 0 hai.

Gateway se machine ko gaya har message **sabse bada** mumkin offset deta hai, wapas aaya har message **sabse chhota**. Sab ek saath sach hone chahiye. Upar `link` ka offset zyada se zyada -10 hai.

**Ek dict return karo:**

- `offsets`: `messages` ki har machine ke liye, gateway chhodkar, `[lowest, highest]`; jis taraf koi message limit nahi deta wahan `None`.
- `verdicts`: `asked` ke har record ke liye, kram se:
  - `"before"`: gateway ki ghadi par `cutoff` se pehle, offset limits mein **kuch bhi** ho;
  - `"not before"`: `cutoff` par ya baad mein, offset limits mein kuch bhi ho;
  - `"cannot say"`: dono mumkin hain, ya machine kisi message mein nahi hai;
  - `"clock changed"`: lowest offset highest se bada hai, yaani kisi ne ye ghadi badli hai.
