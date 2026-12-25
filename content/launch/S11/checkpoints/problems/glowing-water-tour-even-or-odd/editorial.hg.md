## Samasya

**Har tour ke liye a se b tak maangi parity wale walk ka sabse bada XOR nikaalo.**

```text
Input   Output
3 3 4   0
1 2 1   7
2 3 2   6
3 1 4   1
1 1 0
1 1 1
1 2 0
1 2 1
```

Triangle ka XOR 7 hai aur usme 3 passes hain, to wo glow aur parity dono ek saath badalta hai. Pipe par jaakar wapas aane se dono nahi badalte. To 1 se 1 tak even glow 0 aur odd glow 7 hai, aur 1 se 2 tak ye 6 aur 1 hain.

## Samasya samjho

- Walk kuch bhi dohra sakta hai, to band raaston par jaakar wapas aa sakte hain, glow me bina kharche ke.
- Passes ki ginti ki parity state ka hissa hai.
- `-1` ka matlab hai ki dono states connected nahi.

> **Note:** Pipe se jaakar seedha wapas aana 2 passes aur XOR 0 jodta hai.

## Hal tak pahuncho

### Example 1: ek akeli pipe

Pools 1 aur 2 ke beech dye 5 wali ek pipe. States (1, even) aur (2, odd) judi hain, aur (1, odd) aur (2, even) bhi. To 1 se 2 tak sirf odd tour hai, glow 5 ke saath.

**Kyun ye example?** Doubled graph do hisson me toot jaata hai, yahi -1 wala case hai.

### Brute force

Start se pool, parity aur glow ke saare triples search karo. Glow ki ginti karib ek billion ho sakti hai.

### Optimal

(pool, parity) states par graph banao: pipe (u,0) ko (v,1) se aur (u,1) ko (v,0) se jodti hai. Ab parity bas ye batati hai ki walk kahan khatam ho. Kisi bhi graph me s se t tak ke walks ka XOR ek tree path ka XOR aur component ke cycle XORs ka koi bhi set hota hai, kyunki cycle tak jaakar, ghoom kar wapas aa sakte hain. To states par search chalao, tree ke saath `value` rakho, aur har doosre edge ke liye `value[x] ^ value[y] ^ w` component ke basis me daalo. Tour ke liye `value[s] ^ value[t]` se shuru karo aur top bit se neeche wo basis vectors lo jo ise bada karein.

## Code likho

Input padho, `bestGlows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:glowing-water-tour-even-or-odd-run]]

Time complexity O((n + m + q) · 30) hai aur extra space O(n + m) hai.

Aam galti: Har pool ki ek hi copy rakhna aur ek path ki parity check karna. Odd cycle parity badalta hai aur apni dye bhi jodta hai.

**Parity ki shart graph ki doosri copy ban jaati hai.**
