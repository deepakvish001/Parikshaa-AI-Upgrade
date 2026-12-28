Ek motor chhat wale dish ko satellite ki taraf ghumati hai. Dish ek saath `d` alag directions mein hata hua hai. Direction $i$ ki ek **stiffness** $h_i$ hai, aur uska miss $e_i$ har step mein aise badalta hai:

$$e_i^{(k+1)} = e_i^{(k)} - a\, h_i\, e_i^{(k)} + b\,(e_i^{(k)} - e_i^{(k-1)})$$

Knob $a > 0$ batata hai ki motor kitne zor se sudhaarti hai, aur knob $b$, jahan $0 \le b < 1$, batata hai ki pichhle move ka kitna hissa dohraya jaata hai. Pehle step se pehle koi move nahi hua, isliye $b$ wala hissa 0 hai.

Knobs set karte waqt hum bas itna jaante hain ki har stiffness `flat` se `steep` ke beech hai. Tay knobs aur ek stiffness $h$ ke liye miss kai steps ke baad har step mein lagbhag ek hi factor se ghatta hai; use $g(a, b, h)$ kaho, yaani sabse bure start ke liye $|e^{(k)}|^{1/k}$ ki limit. **Sabse achhe knobs wo hain jo `flat` se `steep` tak ke saare $h$ mein sabse bade $g$ ko jitna ho sake chhota karein.** Us sabse chhoti value ko $r$ kaho.

**`set_knobs(flat, steep, shrink, stiff, start)` likho** aur chaar values return karo:

1. sabse achha $a$ aur sabse achha $b$;
2. **promise**: sabse chhota poora $k \ge 1$ jiske liye $r^k \cdot \text{shrink} \le 1.000001$;
3. **real count**: inhi knobs se, misses `start` aur stiffnesses `stiff` ke saath steps chalao, aur pehla $k \ge 1$ return karo jahan $\|e^{(k)}\| \cdot \text{shrink} \le 1.000001 \cdot \|e^{(0)}\|$. Yahan $\|e\|$ squares ke sum ka square root hai.

Sabse achhi jodi ek hi hai. Use exact nikalo aur round mat karo: knobs mein 0.0000001 ka farq bhi counts badal sakta hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
