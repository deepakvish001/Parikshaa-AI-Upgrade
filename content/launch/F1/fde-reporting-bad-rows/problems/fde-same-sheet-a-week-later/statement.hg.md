**`what_jumped(last, now, columns, limits)` likho**: pichhle hafte ki file ko is hafte ki file se milao aur batao ki kya bahut zyada badla.

Zila har somvaar apne saare bachche bhejta hai: pichhle hafte 14,212 the, ab 14,209. Total theek dikha, par ek school gaayab tha, ek dugna ho gaya tha, ek ka code naya tha, aur aadhi ages ud chuki thi.

`last` aur `now` rows ki lists hain, har bachche ki ek. Row ek dict hai jismein `id`, `school` aur shayad baaki `columns` hain. Ek file mein koi `id` do baar nahi hai. `limits` mein whole numbers `alike`, `percent`, `least` aur `points` hain.

**Paanch lists wala dict return karo**:

1. `renamed`: pairs `[old, new]`, `old` se sorted. `old` wo school code hai jo sirf `last` mein hai, `new` wo jo sirf `now` mein hai. Dono ek hi school hain jab `old` ke kam se kam `alike` percent bachche `new` mein hon, **aur** `new` ke kam se kam `alike` percent bachche `old` mein rahe hon. (`alike` hamesha 50 se upar hai, isliye kisi school ke do saathi nahi hote.)
2. `gone`: sirf `last` wale codes jinka naam nahi badla, sorted.
3. `new`: sirf `now` wale codes jo kisi school ka naya naam nahi hain, sorted.
4. `moved`: dono files ke un schools ke dicts `{"school", "was", "now"}` jinke bachchon ki ginti uchhli. Naye code wala school ek hi school gina jaata hai, apne **naye** code ke saath. Ginti uchhli hai jab fark kam se kam `least` bachche ho **aur** `was` ke `percent` percent se zyada ho. Sabse bada fark pehle (upar ya neeche), barabar ho to code se.
5. `blanks`: jo columns aur khaali ho gaye unke dicts `{"column", "was", "now"}`, har file ke khaali cells ki ginti ke saath, `columns` ke kram mein. Cell khaali hai jab wo `None` ho, khaali text ho, ya row mein ho hi nahi. Column tab batao jab uske khaali cells ka hissa, file ki rows ke percent mein, `points` percentage points se zyada badha ho. 10 percent se 16 percent matlab 6 points.
