Har somvaar zila apne saare bachche ek file mein bhejta hai. Pichhle hafte 14,212 the, is hafte 14,209. "Kuch nahi badla," sabne kaha, aur file load ho gayi. Asal mein ek school gaayab tha, doosra dugna ho gaya tha, teesre ka sirf code naya tha, aur aadhi ages ud chuki thi. Total ne sab chhupa liya.

**`what_jumped(last, now, columns, limits)` likho.** `last` aur `now` rows ki lists hain, har bachche ki ek. Row ek dict hai jismein `id` aur `school` hain, aur baaki `columns` bhi ho sakte hain. Ek file mein har `id` ek hi baar hai. `limits` mein whole numbers `alike`, `percent`, `least` aur `points` hain.

Paanch lists wala dict return karo:

1. `renamed`: pairs `[old, new]`, `old` ke kram mein. `old` wo school code hai jo sirf `last` mein hai, `new` wo jo sirf `now` mein hai. Dono ek hi school hain jab `old` ke kam se kam `alike` percent bachche `new` mein hon, **aur** `new` ke kam se kam `alike` percent bachche `old` mein rahe hon. (`alike` hamesha 50 se upar hai, isliye kisi school ke do saathi nahi ho sakte.)
2. `gone`: wo codes jo sirf `last` mein hain aur jinka naam nahi badla, kram se.
3. `new`: wo codes jo sirf `now` mein hain aur kisi school ka naya naam nahi hain, kram se.
4. `moved`: dono files ke wo schools jinke bachchon ki ginti uchhli, dicts `{"school", "was", "now"}` ke roop mein. Naya code wala school yahan ek hi school hai, apne **naye** code ke saath. Ginti uchhli hai jab fark kam se kam `least` bachche ho **aur** `was` ke `percent` percent se zyada ho. Sabse bada fark (upar ya neeche) pehle, barabar ho to code se.
5. `blanks`: wo columns jo aur khaali ho gaye, dicts `{"column", "was", "now"}` ke roop mein, har file ke khaali cells ki ginti ke saath, `columns` ke kram mein. Cell khaali hai jab wo `None` ho, khaali text ho, ya row mein ho hi nahi. Column tab batao jab uske khaali cells ka hissa, file ki rows ke percent mein, `points` percentage points se zyada badha ho. 10 percent se 16 percent matlab 6 points.
