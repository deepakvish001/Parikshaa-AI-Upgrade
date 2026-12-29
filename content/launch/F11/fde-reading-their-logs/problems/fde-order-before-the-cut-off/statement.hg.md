Ek stock broker opening price ke orders 09:08:00 tak leta hai, apne **gateway** ki ghadi ke hisaab se. Ek client naraaz hai: uska order "der se aaya" kehkar refuse hua, par exchange link ka log 09:07:59.900 kehta hai. Broker tumse poochhta hai ki sahi kaun hai. Mushkil ye hai: har machine ki apni ghadi hai, aur logs mein kuch jawab apne sawaal ke bheje jaane se pehle pahunch jaate hain.

Ghadiyon par bharosa nahi kar sakte, par ek baat par kar sakte ho: **koi message bheje jaane se pehle nahi pahunchta.** Raaste mein kitna time laga, ye pata nahi; wo 0 bhi ho sakta hai.

Saare times aadhi raat se poore milliseconds hain. Machine ka **offset** yaani ek hi pal mein uski ghadi jo dikhati hai, minus gateway ki ghadi jo dikhati hai. Ye poora number hai, aur negative bhi ho sakta hai. Gateway ka apna offset 0 hai.

- `messages`: records `{"from": "gateway", "to": "link", "sent": 1000, "got": 990}`. `sent` bhejne wale ki ghadi se padha gaya, `got` lene wale ki ghadi se. Dono mein se ek hamesha gateway hai.
- `asked`: records `{"machine": "link", "at": 1005}`, us machine ki ghadi par padha hua time.
- `cutoff`: gateway ki ghadi ka ek time.

Gateway se machine ko gaya har message **sabse bada** mumkin offset deta hai, machine se gateway ko aaya har message **sabse chhota**. Saare messages ek saath sach hone chahiye. Upar wale example mein `link` ka offset zyada se zyada -10 hai.

**`judge_times(messages, asked, cutoff)` likho.** Ek dict return karo:

- `offsets`: `messages` ki har machine ke liye, gateway chhodkar, `[lowest, highest]`; jis taraf ke baare mein koi message kuch nahi batata wahan `None`.
- `verdicts`: `asked` ke har record ke liye, kram se:
  - `"before"` agar wo pal gateway ki ghadi par `cutoff` se pehle tha, offset apni limits mein **kuch bhi** ho;
  - `"not before"` agar wo `cutoff` par ya baad mein tha, offset apni limits mein kuch bhi ho;
  - `"cannot say"` agar dono mumkin hain, ya machine kisi message mein nahi hai;
  - `"clock changed"` agar machine ka lowest offset uske highest se bada hai. Tab koi ek offset nahi baithta: kisi ne subah ke beech ye ghadi badli hai.
