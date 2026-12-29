Ek coal washery wazan ke hisaab se freight deti hai. Uska raat ka job railway ki feed se wagon ke wazan jodta hai aur limit se upar wale wagon ki list banata hai. Railway ne apne paanch mein se do weighbridge par naya software lagaya. Tab se kuch wazan text mein aate hain, aur raat ka job error dekar ruk jaata hai.

**`weigh(wagons, limit)` likho.** Har wagon ek dict hai jisme `no` hai aur aksar `kg` bhi. Wazan tab padha ja sakta hai jab wo

- poora number ho, pehle jaisa: `58200`; ya
- aisa text ho jisme saare comma aur dono sire ke space hatane ke baad sirf `0` se `9` tak ke digits bachen, kam se kam ek: `"58200"`, `" 58,200 "`, `"1,02,400"`.

Baaki sab **nahi padha ja sakta**: missing `kg`, `null`, `""`, `"NA"`, `"58.2 t"`, `"-40"`, doosri script ke digits, aur `true` aur `false` bhi, jo ek weighbridge sensor band hone par bhejta hai.

Ek dict return karo:

- `total`: jo wazan padhe ja sake unka jod, kg mein;
- `over`: har us wagon ka `no` jiska wazan `limit` se **zyada** hai;
- `unread`: har us wagon ka `no` jiska wazan nahi padha ja saka. Inhe koi insaan dobara tolega, isliye ek bhi chhootna nahi chahiye.
