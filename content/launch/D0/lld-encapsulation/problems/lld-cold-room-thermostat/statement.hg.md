**`Thermostat` class likho**, jo dairy ke ek cold room ka temperature do seemaon ke andar rakhti hai aur galat readings ginti hai.

`Thermostat(low, high)` in seemaon se shuru hota hai, aur `low` kabhi `high` se upar nahi hota. Pehli reading se pehle temperature `low` hai.

- `read(degrees)` sensor ki ek reading leta hai.
  - `low` se `high` tak, dono shaamil, reading achhi hai. Wahi temperature ban jaati hai, aur method `true` deta hai.
  - `low` se neeche ho to temperature `low` ho jaata hai; `high` se upar ho to `high`. Reading galat hai: wo gini jaati hai, aur method `false` deta hai.
- `setLimits(low, high)` seemaein badalta hai.
  - `low` agar `high` se upar ho to `false` deta hai aur kuch nahi badalta.
  - Warna `true` deta hai. **Temperature nayi seemaon ke bahar ho to turant paas wali seema par aa jaata hai.** Ye reading nahi hai, isliye kuch nahi gina jaata.
- `current()` temperature deta hai. Wo hamesha us waqt ki seemaon ke andar hota hai.
- `badReadings()` batata hai ki shuru se ab tak kitni galat readings aayi. Nayi seemaon se ye number nahi badalta.

Reading ek baar seema par laayi gayi to uski pehli value bhula di jaati hai. Baad mein seema chaudi karne se wo wapas nahi aati.

Program ek saath kai rooms rakhta hai, har ek ka apna thermostat.

Python mein methods ke naam `set_limits` aur `bad_readings` hain.
