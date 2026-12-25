## Samasya

**1..n par wo search trees gino jinme `pd` ki search theek diye hue drawers kholti hai.**

```text
Input   Output
8 3     5
5 2 3
```

5 par left jaane se 6 se 8 azaad ho jaate hain, jo 5 trees banate hain. Baaki azaad blocks me ek-ek number hai, to jawab 5 hai.

## Samasya samjho

- Path yeh tay karta hai ki kaun sa drawer kiske upar hai, par baaki numbers ke baare me kuch nahi kehta.
- Left mudne ka matlab hai aage ka har number chhota hoga.
- Koi number pehle ke mod ko tode to jawab `0` hai.

> **Note:** m alag numbers par search trees ki ginti sirf m par nirbhar hai. Yeh Catalan number `C(2m, m) / (m + 1)` hai, aur m = 0 ke liye 1.

## Hal tak pahuncho

### Example 1: ek chhota path jisme ek mod hai

n = 6 aur path 4, 2 lo. 4 par clerk left jaata hai, to 5 aur 6 ek azaad tree banate hain: 2 shapes. 2 par, jo chahiye drawer hai, left me 1 hai (1 shape) aur right me 3 hai (1 shape). Jawab 2 hai.

**Kyun ye example?** Isme dono tarah ke azaad block dikhte hain: chhodi hui side aur target ke neeche ki do sides.

### Brute force

n numbers par har tree banao aur har ek me search karo. Trees ki ginti har naye number par karib 4 guna badhti hai, to yeh n = 15 ke aas paas ruk jaata hai.

### Optimal

Ek window `(lo, hi)` rakho. Path ka har drawer iske andar hona chahiye. Agar agla number chhota hai, to is drawer aur `hi` ke beech ke numbers kat gaye: wo sab iske right me latkenge aur kisi bhi shape me. Phir `hi` ko is drawer par le aao. Doosra mod left me aisa hi hai. Aakhri drawer par dono blocks azaad hain. Blocks ke numbers alag hain, isliye choices multiply hoti hain. Factorials aur inverse factorials se har Catalan number turant milta hai.

## Code likho

Input padho, `countCabinets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-post-office-drawer-searc-run]]

Time complexity O(n + d) hai aur extra space O(n) hai.

Aam galti: chahiye drawer ke neeche ke do blocks bhool jaana, ya window check chhod dena.

**Ek search path baaki numbers ko alag-alag blocks me baant deta hai, har block ka ek Catalan number.**
