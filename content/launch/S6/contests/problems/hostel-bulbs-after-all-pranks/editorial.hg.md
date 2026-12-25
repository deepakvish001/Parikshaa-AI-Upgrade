## Samasya

**Wiring tree ki poori shaakhaayen kai baar palto aur aakhri bulbs print karo.**

```text
Input       Output
6 2         110011
1 1 2 2 3
101100
2 3
```

Switches 2 aur 3 kamra 1 ko chhod kar har kamre tak pahunchte hain, theek ek-ek baar.

## Samasya samjho

- Kamra `p_i` kamra `i` ko current deta hai, aur uska number hamesha chhota hai.
- Press us kamre aur uske neeche sab tak pahunchta hai.
- Ek bulb ke do flips cancel ho jaate hain.

> **Note:** Presses ka order bilkul matter nahi karta.

## Hal tak pahuncho

### Example 1: ek chhota taar

Kamre 1, 2, 3 ek taar par hain. Pehle kamra 1 dabao, phir kamra 2. Bulb 1 ek baar palatta hai. Bulbs 2 aur 3 do baar, to wo pehle jaise hain.

**Kyun ye example?** Isse dikhta hai ki upar aur neeche ke presses ek hi bulb par judte hain.

### Brute force

Har press ko aate hi karo aur neeche ke har kamre ko palto. Kamra 1 baar-baar dabane par har baar n flips, kul 3.6 billion.

### Optimal

Bulb utni baar palatta hai jitne presses us kamre se kamra 1 tak ke kamron par hue. Sirf odd ya even matter karta hai. Pehle har us kamre par mark lagao jiska apna switch odd baar dabaa. Phir kamra 2 se n tak chalo aur har mark ko parent ke mark se xor karo. Parent ka number chhota hai, to uska mark pehle se poora hai. Aakhir me odd mark wale bulbs palto.

## Code likho

Input padho, `finalLights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-bulbs-after-all-pranks-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: marks ko kamra n se 2 ki taraf le jaana, jisse child parent ko bahut jaldi padh leta hai.

**Pehle saare updates jama karo, phir ek baar neeche bhejo.**
