`static List<String> enter(String[] lines, long[] paid)` likho, jo `n` mess fees ki parchiyan darj kare. Parchi ek line hai jisme `room:amount` items commas se alag. `paid` mein har room `1..R` ka ek slot (slot 0 unused).

Parchi **theek** tabhi hai jab har item theek ho. Theek parchi ka har amount uske room mein jodo. Kharab parchi se **kuch nahi** jodo, aur lautaayi list mein `line i: reason` daalo (`i` parchiyan 1 se).

Reason pehle kharab item se, is order mein:
1. `format`: item mein theek ek `:` nahi (khaali item bhi).
2. `room`: room 1 se `R` ka whole number nahi.
3. `amount`: amount 1 se 5000 ka whole number nahi.

Whole number wo jo `Integer.parseInt` maane. Kharab parchi aage wali ko kabhi nahi rokti.
