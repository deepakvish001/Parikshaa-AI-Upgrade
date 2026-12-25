Hostel mess ko `n` fee slips milti hain. Ek slip ek line hai jisme comma se alag kiye ek ya zyaada items hain. Item `room:amount` hota hai.

**Method `static List<String> enter(String[] lines, long[] paid)` likho.** `paid` mein har room `1..R` ka ek slot hai (slot 0 use nahi hota). Saari slips ko order mein dekho.

Slip **sahi** tabhi hai jab uska har item sahi ho. Sahi slip ka har amount uske room mein jodo. Kharab slip se **kuch mat** jodo, aur returned list mein `line i: reason` daalo, jahan `i` slips ko 1 se ginta hai.

Reason pehle kharab item se aata hai, is order mein check karke:

1. `format`: item mein theek ek `:` nahi hai (khaali item bhi isi mein aata hai).
2. `room`: room 1 se `R` tak ka whole number nahi hai.
3. `amount`: amount 1 se 5000 tak ka whole number nahi hai.

Whole number wahi hai jo `Integer.parseInt` accept kare. Kharab slip baad wali slips ko kabhi nahi rokti.
