## Samasya

**Har hisse ke liye gino ki usme barabar size ki kitni hook-eye jodiyan banti hain.**

```text
Input            Output
6 4              3
2 -2 -3 2 3 -2   1
1 6              1
2 4              0
3 5
4 4
```

Poori line 2 -2 -3 2 3 -2 me size 2 ke do hook aur do eye hain, aur size 3 ka ek-ek, to teen kundiyan. Chhote hisson me sirf ek size ke dono taraf bachte hain.

## Samasya samjho

- Hisse ka jawab saare sizes par min(hook, eye) ka jod hai.
- Orders ek doosre se alag hain aur pehle jawab se pehle hi sab pata hain.
- Positive number hook hai, negative number eye.

> **Note:** Ek tukda sirf apne size ka term badalta hai, aur zyada se zyada 1 se.

## Hal tak pahuncho

### Example 1: ek size ke tukde ek-ek karke aate hue

Tukde 4, 4, -4, -4 lo aur hissa badhao. Pehle do hook ke baad koi eye nahi, to ginti 0. Pehli eye se 1 kundi banti hai. Doosri eye se 2. Ab pehla hook hatao: ek hook aur do eye bache, to ginti wapas 1.

**Kyun ye example?** Isse saaf dikhta hai ki ginti kab hilti hai: sirf jab badalne wali taraf chhoti ho.

### Brute force

Har hissa shuru se gino. Lambe hisse aur 30000 orders se lagbhag 900 million steps hote hain.

### Optimal

Orders ko baaye sire ke block se, aur block ke andar daaye sire se sort karo, har doosre block me disha ulti rakho. Dono sire baari-baari har order tak le jao. Jab tukda `x` aata hai, to ginti badhti hai agar pehle `have[x] < have[-x]` tha. Jab wo jaata hai, to ginti ghatti hai agar baad me `have[x] < have[-x]` ho. Har jawab uski asli jagah par rakho.

## Code likho

Input padho, `claspCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clasp-halves-on-the-bench-run]]

Time complexity O((n + q) · √n) hai aur extra space O(n + q) hai.

Aam galti: hatate waqt `<=` lagana, jisse kundi kat jaati hai jabki chhoti taraf doosri thi.

**Agar ek element jawab ko constant time me badalta hai aur queries offline hain, to queries ka kram badlo.**
