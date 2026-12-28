## Samasya

**Har train ki sabse believable delay nikalo jab readings mein noise ho aur ek usual delay pehle se maani gayi ho.**

```text
Input              Output
2                  16.000000 10.000000 7.000000
3 3 10.0 4.0 4.0   0.666667 0.000000 0.500000
0 0 2              33.000000
16.0 22.0 4.0      0.181818
2 1 30.0 2.0 6.0
0 0
41.0 52.0
```

Deviation barabar hain to usual delay 10 ek reading ke barabar hai, isliye train 0 ke liye 10, 16 aur 22 ka average 16 hai, aur khaali train 10 par rehti hai.

## Samasya samjho

- `spread` trains ke baare mein hai: unki asli delays kitni alag hain.
- `noise` ek reading ke baare mein hai: wo apni train ki asli delay se kitni door girti hai.
- Trust 0 se 1 tak ka hissa hai, aur ginti par nirbhar hai, readings par nahi.

> **Note:** Aise estimate ko MAP kehte hain, yaani maximum a posteriori. Bell curve mein ye peak hi naye belief ka mean bhi hai.

## Hal tak pahuncho

### Example 1: ek nayi train

Usual 20, spread 3, noise 6, readings 32 aur 38. Usual delay 36 / 9 = 4 readings ke barabar hai. Believed delay (4 · 20 + 32 + 38) / 6 = 25 hai, aur trust 2 / 6.

**Kyun ye example?** Seedha average 35 hai, phir bhi do noisy readings belief ko sirf ek tihaai raasta khiskati hain.

### Brute force

Har train ke liye peak dhoondo aur har baar poora register padho. 20,000 trains aur 60,000 readings par search ke ek step mein hi ek billion se zyada baar dekhna padta hai.

### Optimal

Product ka log squared gaps ka jod hai, minus ke saath. Slope wahan zero hai jahan khinchav barabar hon: `(usual - θ) / spread²` plus `(x - θ) / noise²` ka jod. Isliye `θ` barabar `usual` plus `x - usual` ka jod, bata ginti plus `noise² / spread²`. Saari trains ki ginti aur jod `np.bincount` aur `minlength` se ek baar mein milte hain.

## Code likho

Input padho, `believed_delays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + g) hai aur extra space O(g) hai.

Aam galti: Standard deviations ko waise hi laga dena. Har taraf ka khinchav 1 bata uska variance hai, isliye dono ka square zaroori hai.

**Prior kuch extra readings hai; unhe gino aur average lo.**
