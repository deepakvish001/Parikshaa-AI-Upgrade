Ramu kaka Kaveri Hostel ke dhobi hain. Har subah wo laundry ke bags ikattha karte hain aur har bag ki ek kagaz ki parchi ek lambe taar par latka dete hain, usi kram me jisme bags aaye. Har parchi par ek room number hai. Parchi `1` pehle latakti hai, phir parchi `2`, aur aise hi parchi `n` tak: taar ek chain hai jahan parchi `i` ke baad parchi `i + 1` aati hai.

Shaam ko wo bags floor dar floor dete hain, to unhe parchiyan **room number se sorted, sabse chhota pehle** chahiye. Do bags ek hi room se aa sakte hain. Tab jo bag **pehle aaya wo pehle hi rehna chahiye**, kyunki us room ke ladke baari baari lete hain.

Jaise, agar parchi `1` se `4` par room numbers `305 112 305 112` hain, to parchiyon ka sorted kram `2 4 1 3` hai.

Tumhe kai taar milte hain. **Har taar ke liye parchi numbers sorted kram me print karo.**

Ek function `sortList(val, nxt, head)` likho (Python aur C me: `sort_list`) jo chain ko **list par merge sort** se sort kare: use todo, hisse sort karo, aur unhe **links badal kar** merge karo. Sorted chain ki pehli parchi lautao. `val[i]` parchi `i` par room number hai aur `nxt[i]` agli parchi, "koi nahi" ke liye `0`. Parchiyon ko array me copy mat karo aur library sort use mat karo. Tum arrays ki jagah pointers ya references ke saath asli nodes bhi bana sakte ho.

> **Note:** Ek taar par `10^5` parchiyan ho sakti hain. Har parchi ko sorted hisse par shuru se chal kar uski jagah rakhna bahut dheema hai.
