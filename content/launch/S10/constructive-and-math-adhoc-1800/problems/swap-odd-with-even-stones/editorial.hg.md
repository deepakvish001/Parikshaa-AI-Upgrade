## Samasya

**Kam se kam swaps me baat sort karo, jahan har swap me ek odd aur ek even baat ho.**

```text
Input       Output
5           4
3 1 5 2 4   4 2
            3 5
            1 3
            4 1
```

`3 2 1` me do odd baat ko jagah badalni hai, to even baat 2 udhaar lekar lautaya jaata hai: 3 swaps.

## Samasya samjho

- Har khaane se us khaane tak teer banao jahan uska baat jaana chahiye; teer cycles banate hain.
- Ek swap cycles ki ginti theek ek se badalta hai.
- Length 2 ya zyada wali ek-tarah cycle apne andar koi swap nahi kar sakti.

> **Note:** Sahi jagah wala baat length 1 ki cycle hai, use kuch nahi chahiye.

## Hal tak pahuncho

### Example 1: ek odd jodi aur ek even jodi

`3 4 1 2` lo. Baat 1 aur 3 odd cycle banate hain, 2 aur 4 even cycle. Dono ke beech ek swap se chaar baat ki ek cycle banti hai, jise phir 3 swaps chahiye: kul 4. Har jodi ko alag helper se theek karte to 3 + 3 = 6 lagte.

**Kyun ye example?** Isse dikhta hai ki ulti tarah wali do cycles ek doosre ki madad kar sakti hain.

### Brute force

Saari lines par breadth-first search sabse chhoti list deta hai, par lines n! hain, to sirf n = 8 ke aas paas chalta hai.

### Optimal

L length ki mixed cycle L - 1 allowed swaps me sort hoti hai: aisa baat ghar bhejo jiska cycle me padosi doosri tarah ka ho, aur uski apni tarah ka ek aur baat ho, taaki cycle mixed rahe. Ek-tarah cycle ko pehle doosri tarah se jodna padta hai. Odd wali ko even wali se jodne par ek hi merge dono ko theek karta hai. Bachi hui ko baat 1 ya 2 se jodo. Jawab (n - cycles) + 2 · max(odd cycles, even cycles) hai.

## Code likho

Input padho, `sortStones` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:swap-odd-with-even-stones-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har ek-tarah cycle ko alag theek karna, jisme har jodi par 2 swaps barbaad hote hain.

**Do cycles ke beech swap unhe jodta hai; ek jod se do dikkatein theek karo.**
