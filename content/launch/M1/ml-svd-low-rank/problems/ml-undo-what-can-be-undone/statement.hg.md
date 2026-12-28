Ek hall mein `m` microphones hain aur ek sound desk jisme `n` faders hain. `A[i][j]` batata hai ki fader $j$ 1 upar jaaye to microphone $i$ kitna sunta hai. Har song microphones par apni alag loudness chahta hai, aur desk ko uske liye faders $x$ nikalne hain.

Faders ke kuch mix kisi microphone tak mushkil se pahunchte hain. Unhe use karein to wish ka chhota sa noise bhi faders ko 5000 tak bhej deta hai. Isliye kamzor mix chhod diye jaate hain. Unhe dekhne ke liye table ko **layers** ke sum mein likho:

$$A = \sum_l s_l \, u_l v_l^\top, \qquad s_1 \ge s_2 \ge \dots > 0$$

Saare $u_l$ ki length 1 hai aur wo aapas mein right angle par hain, aur saare $v_l$ bhi aise hi hain. Number $s_l$ layer $l$ ki strength hai.

Song $j$ ka apna `cuts[j]` hai:

1. sirf wo layers rakho jinme $s_l > \text{cuts}_j \cdot s_1$ ho; unke sum ko $A_j$ kaho
2. un saare $x$ ko dekho jo $\|A_j x - b_j\|$ ko sabse chhota banate hain, jahan $b_j$ song ki wish hai, yaani `B` ka column $j$
3. unmein se sabse chhoti length $\|x\|$ wala $x$ lo

**`set_faders(A, B, cuts)` likho.** `A` ek `(m, n)` float array hai, `B` `(m, songs)` hai aur `cuts` mein `songs` numbers hain. Do arrays return karo: faders `X`, shape `(n, songs)`, har song ka ek column, aur har song ke liye rakhi gayi layers ki ginti. Zeros ki table mein koi layer nahi hoti, tab saare faders 0 par rehte hain.

`np.linalg` ka har ready call use kar sakte ho.
