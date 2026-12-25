Reservation clerk har passenger do lines mein type karta hai: seat number, aur uske neeche poora naam. Purana program khaali naam print karta tha.

**Function `void readPassenger(istream& in, int& seat, string& name)` likho.** Ye `in` se ek passenger padhta hai. `name` **poori doosri line honi chahiye, bilkul waisi jaisi type hui**: usme kai words ho sakte hain, wo spaces se shuru ho sakti hai, aur khaali bhi ho sakti hai (abhi bina naam ki seat).

`main` aapka function `n` baar call karta hai aur har passenger ko `seat [name] length` likh kar print karta hai, jahan `length` naam ke characters ki ginti hai. Ant mein wo batata hai ki kitne naam khaali the.
