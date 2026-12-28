Neeche ki report is problem ke liye banayi gayi hai. Usmein ek chhota image net kai sizes mein scale hota hai aur parameters aur multiply-adds ki table chhapti hai. Report kehti hai ki scaled width aur depth round kiye gaye hain, par kaise, ye nahi. Wo rounding dhoondo jisse chhapi hui table banti hai, phir wo rows nikalo jo table mein nahi hain.

### Setup

Base net $R \times R$ ki image leta hai, 3 channels ke saath. Uski layers, kram se:

- **Stem:** $3 \times 3$ convolution, stride 2, $c_0$ channels tak.
- **Stages:** stage $i$ mein $r_i$ blocks hain, kernel $k_i$, pehla stride $s_i$, expansion $e_i$ aur $c_i$ output channels.
- **Head:** $1 \times 1$ convolution $c_h$ channels tak, saari jagahon ka mean, aur bias ke saath fully connected layer $C$ classes tak.

$p$ se $q$ channels aur stride $s$ wale **block** mein teen convolutions hain, aur $h = e \cdot p$:

1. $1 \times 1$, $p$ se $h$ channels, stride 1. Jab $e = 1$ ho to ye nahi hota.
2. $k \times k$ depthwise, $h$ channels $h$ groups mein, stride $s$.
3. $1 \times 1$, $h$ se $q$ channels, stride 1.

Stage mein sirf pehle block ka stride $s_i$ hai aur wahi pichhli layer ke channels leta hai; baaki ka stride 1 hai aur wo $c_i$ se $c_i$ jaate hain. Shortcut ka kharch kuch nahi.

### Method

Scaled net ka ek width factor $w$, ek depth factor $d$ aur image size $R$ hota hai. Dono factors **sauvein hisson** mein diye hain (`110` matlab 1.10), aur saari rounding exact values par hoti hai. Har channel number $c_0$, $c_i$ aur $c_h$ ban jaata hai $W(w \cdot c)$, aur har $r_i$ ban jaata hai $D(d \cdot r_i)$. Divisor $u$ ke saath width rule $W(z)$ inmein se ek hai:

- `0` nearest: $z$ ke sabse paas wala $u$ ka multiple, aadha ho to upar, par kam se kam $u$.
- `1` guarded: rule 0 jaisa; agar result $0.9 \cdot z$ se kam ho, to usmein $u$ jodo.
- `2` up: $u$ ka sabse chhota multiple jo $z$ ke barabar ya zyada ho.
- `3` down: $u$ ka sabse bada multiple jo $z$ ke barabar ya kam ho, par kam se kam $u$.

Depth rule $D(z)$ inmein se ek hai: `0` upar wala poora number, `1` sabse paas wala poora number (aadha ho to upar, kam se kam 1), `2` neeche wala (kam se kam 1).

### Kya report hua hai

- **Size:** stride $s$ wali convolution $n$ ki side ko $n / s$ banati hai, upar round karke.
- **Parameters:** $a$ se $b$ channels, $g$ groups wali $k \times k$ convolution mein $k^2 \cdot (a / g) \cdot b$ weights hain aur koi bias nahi. Har convolution ke baad ek normalisation hai jismein har output channel ke 2 parameters hain. Aakhri layer mein $c_h \cdot C + C$ hain.
- **Multiply-adds:** convolution ke weights guna uski output jagahein (output side ka square), plus aakhri layer ke $c_h \cdot C$. Normalisation, bias aur mean 0 gine jaate hain.

Table ke saare numbers exact hain. Rules ki sirf ek jodi poori table deti hai.

**Teen functions likho**, har ek agle mein kaam aata hai:

- `scaled(base, w, d, u, wrule, drule)` channel numbers (stem, stages, head) aur stages ke block numbers return karta hai.
- `cost(base, w, d, size, u, wrule, drule)` parameters aur multiply-adds return karta hai.
- `rebuild_table(base, u, rows, asked)` width rule, depth rule aur har pooche gaye net ka cost return karta hai.

Functions ke aas paas ka program cases padhta hai aur result print karta hai.
