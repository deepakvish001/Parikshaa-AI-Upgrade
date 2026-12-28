Ek delivery robot housing colony mein raasta seekhta hai. Wahan `S` jagah hain aur har jagah `A` button, dono 0 se numbered. Asli kadam dheeme hain aur battery khaate hain. Isliye har asli kadam ke baad robot khada rehkar **apni memory ke purane kadam dohraata hai**, poore `K`.

Robot do cheezein rakhta hai:

- scores ki table $Q$, shape `(S, A)`, shuru mein zeros;
- ek **memory**: ab tak dabaye gaye har pair (jagah, button) ke liye **pichhli** baar kya hua: reward aur agli jagah, aur us asli kadam ka number. Gate khulte aur band hote hain, isliye usi pair ka purana result bhula diya jaata hai.

Asli kadam ke number $t = 1, 2, \dots$ hain. Kadam $t$ ek row `(s, a, r, z)` hai: jagah $s$ par button $a$ ne reward $r$ diya aur jagah $z$ par pahunchaya. Agar $z$ `-1` hai to parcel pahunch gaya aur aage kuch nahi. Har row ke liye:

1. Asli kadam se **seekho**:

$$Q[s, a] \leftarrow Q[s, a] + \alpha \, (r + \gamma \max_b Q[z, b] - Q[s, a])$$

   Agar $z$ `-1` hai, to $\gamma$ wala hissa chhod do.
2. Is kadam ko memory mein **likho**.
3. Ek ke baad ek `K` baar **dohrao**. Maan lo memory mein $m$ alag pairs hain, us kram mein jisme har ek **pehli** baar dabaya gaya tha. Agla diya hua number $u$ index `int(u * m)` wala pair chunta hai. Uske yaad result se usi rule se seekho, par reward ye lo

$$r + \kappa \sqrt{t - \text{last}}$$

yahan $\text{last}$ us asli kadam ka number hai jisme ye pair pichhli baar dabaya gaya tha. Jo pair kaafi der se nahi dabaya, wo thoda behtar dikhta hai, taaki robot use phir jaanchne jaaye. Dohraana asli try nahi hai: usse sirf $Q$ badalta hai.

**`rehearse(S, A, steps, picks, alpha, gamma, kappa)` likho.** `steps` ek integer array hai, shape `(n, 4)`, aur `picks` float array, shape `(n, K)`: row `i` kadam `i + 1` ki hai. $Q$ return karo. Inputs ko mat badalna.
