**`LeaveDesk` class ko dobara likho, taaki wo na ka kaaran bataye aur manager jawab de sake.** Starter mein purane niyam ka chalta hua code hai, bit tricks mein thoosa hua. Ek desk ek insaan ke liye hai.

- `LeaveDesk(balance)`: insaan ke paas `balance` din ki chhutti hai.
- `ask(kind, days, notice)`: insaan `days` din maangta hai, shuru hone se `notice` din pehle. Niyam isi kram mein dekhe jaate hain, aur jo pehla baithta hai uska word return hota hai:
  1. `balance`: `days` bache hue din se zyada hai.
  2. `notice`: notice kam hai. `casual` ko kam se kam 2 chahiye, `sick` ko 0, `earned` ko 7, aur nayi kism `study` ko 20.
  3. `manager`: `days` 3 se zyada hai. Request manager ka intezaar karti hai, aur abhi koi din nahi kat-ta.
  4. `approved`: din turant kat jaate hain.
- `settle(agreed)`: **naya**. Manager us waiting request ka jawab deta hai jo sabse pehle maangi gayi thi, aur har haal mein uska intezaar khatam hota hai. Return:
  - `none` jab kuch wait nahi kar raha;
  - `refused` jab `agreed` false ho;
  - `balance` jab `agreed` true ho par ab din bache hue din se zyada hon; kuch nahi kat-ta;
  - `approved` warna; din kat jaate hain.
- `left()`: **naya**. Bache hue din deta hai. Waiting requests ise kam nahi karti.

Purana code pehle do niyam ke liye `no` kehta tha. Word `no` ab istemal nahi hota.

Python mein bhi methods ke naam yahi hain.
