Robot workshop me ek gol belt hai jisme `n` slots hain, `1` se `n` tak. Har slot me ek part hai, aur har part ka ek label hai. Belt ko ek ke baad ek `q` commands milte hain:

- `1 k`: belt ghoomti hai. Slot `i` ka part slot `i + k` par chala jaata hai. Slot numbers gol ghoomte hain: slot `n` ke baad slot `1` aata hai.
- `2`: belt mirror hoti hai. Slot `1` aur `n` ke parts jagah badalte hain, slot `2` aur `n − 1` ke bhi, aur aise hi aage.
- `3 x y`: arm slot `x` aur `y` ke parts swap karta hai.
- `4 x`: camera slot `x` ko dekhta hai.

**Camera ke har look par dikha label print karo, aur saare commands ke baad slots `1` se `n` ke labels print karo.**

Function `runBelt` likho (Python aur C me: `run_belt`). Wo camera ne jo dekha wo aur aakhri belt lautata hai.
