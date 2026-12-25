Ek lambi power line me `n` spans hain. Har span par do circuit hain, circuit `1` aur circuit `2`. Shuru me span `i` ka circuit `1` `a[i]` kW aur circuit `2` `b[i]` kW load uthata hai. Load negative bhi ho sakta hai: rooftop solar power wapas bhejta hai.

Control room `q` actions karta hai:

- `1 c l r x`: `l` se `r` tak har span par circuit `c` ka load `x` se badalta hai.
- `2 l r`: `l` se `r` tak har span par dono circuit swap ho jaate hain. Har ek doosre ka load le leta hai.
- `3 c l r`: `l` se `r` tak har span par circuit `c`, doosre circuit ko **mirror** karta hai: ab us par utna hi load hai jitna doosre par. Doosra circuit nahi badalta.
- `4 l r`: spans `l` se `r` ke liye teen numbers batao: circuit `1` ka sabse bada load, circuit `2` ka sabse bada load, aur kisi ek span par dono circuits ka sabse bada **total**.

**Type 4 ke har action ka jawab do.**

Function `worstLoading(n, a, b, ops)` likho (Python aur C me: `worst_loading`) jo har report ke liye ek triple lautaye.
