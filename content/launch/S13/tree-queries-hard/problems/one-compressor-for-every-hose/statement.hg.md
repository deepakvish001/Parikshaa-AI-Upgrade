Ek mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave kisi purani cave se khodi gayi, dono ke beech ek tunnel hai. To kisi bhi do caves ke beech theek ek raasta hai.

Har cave me ek drill chalti hai jise hawa chahiye. Cave `i` ki drill ko hose ke apne end par `a_i` pressure chahiye. Saare hoses ek hi compressor se aate hain, aur har drill ka apna hose hai. Purane hoses leak karte hain: cave `i` ki drill ka hose **har tunnel par** `b_i` pressure khota hai.

To agar compressor cave `v` me hai, aur `v` aur `i` ke beech `d` tunnels hain, to cave `i` ki drill tabhi chalti hai jab compressor kam se kam `a_i + b_i · d` de. Compressor saare hoses ko ek hi pressure deta hai. Khud cave `v` ki drill ke liye `d = 0` hai.

**Har cave `v` ke liye wo sabse kam pressure batao jisse saari `n` drills chalein, agar compressor `v` me rakha ho.**

Function `pressureNeeded(n, p, a, b)` likho (Python aur C me: `pressure_needed`) jo caves `1, 2, ..., n` ke jawab lautaye.
