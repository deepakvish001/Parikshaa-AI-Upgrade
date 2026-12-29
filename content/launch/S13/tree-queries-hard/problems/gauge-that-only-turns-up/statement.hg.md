Tree path par har walk ke liye gino ki gauge ki sui kitni baar upar jaati hai.

- `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave se us purani cave tak tunnel hai jisse wo khodi gayi, to kinhi do caves ke beech theek ek raasta hai.
- Cave `i` me gas level `a_i` hai.
- Har cave me gauge cave ke gas level ko apni dikhayi value se compare karta hai. Level **strictly bada** ho to sui upar jaakar is level par aa jaati hai. Barabar ya chhota ho to kuch nahi hota. Sui apne aap kabhi neeche nahi aati.

Phir `q` cheezein hoti hain:

- `1 v y`: cave `v` ka gas level ab `y` hai.
- `2 u v h`: gauge ko `h` par set karke cave `u` se cave `v` tak le jaate hain. Wo raaste ki har cave ko order me check karta hai, `u` pehle aur `v` aakhir me.

**Har walk ke liye lautao ki sui kitni baar upar jaati hai.** Gauge ko `h` par set karna nahi ginte. Walk se gas levels nahi badalte.

`gaugeTurns(n, p, a, ops)` likho (Python aur C me: `gauge_turns`) jo answers order me lautaye.
