## Samasya

**Har range ke liye ek shuru ka total apne se bada na hone wali har value sokhta hai aur badhta jaata hai; aakhri total aur ginti batao.**

```text
Input        Output
5 3          8 3
3 9 1 2 20   7 3
1 4 2        8 0
1 5 1
2 2 8
```

Mission 1 me mass 2 wala probe 1, 2 aur 3 pakadkar 8 tak pahunchta hai, jabki 9, 8 se bhaari hai. Mission 2 teen tukde pakadkar 7 tak jaata hai, aur mission 3 kuch nahi pakadta.

## Samasya samjho

- Pakadne se probe sirf bhaari hota hai, to koi doosra mauka band nahi hota.
- Line me kram se farak nahi padta, sirf range ke masses se.
- Probe ka mass 32 bits se aage jaata hai.

> **Note:** Badhte kram me pakadne se har mumkin tukda mil jaata hai.

## Hal tak pahuncho

### Example 1: Poore blocks

Range me 1, 1, 6 aur 50 hain, aur probe ka mass 2 hai. 1 tak ki values ka block poora fit hota hai, mass 4 banta hai. 6, 4 ke liye bhaari hai, to walk rukti hai. Agar mass 6 hota, to 1, 1 aur 6 se 14 banta, aur 50 phir bhi bhaari rehta.

**Kyun ye example?** Ye dikhata hai ki block kab poora liya jaata hai aur walk kab khatam hoti hai.

### Brute force

Har range sort karne me har mission par lagbhag 30000 · 15 steps, kul lagbhag 10^10.

### Optimal

Alag masses sort karo aur har prefix ke liye count-aur-sum tree ka ek version banao; do versions ka antar ek range batata hai. Halki taraf se chalo: node ka sabse chhota mass probe se upar ho to lauto; sabse bada upar na ho to poora node jodo; warna baanto. Ek level ke lagataar do adhoore nodes mass ko kam se kam dugna karte hain, to walk O(log n · log V) hai.

## Code likho

Input padho, `probeRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:probe-grows-on-comet-dust-run]]

Time complexity O((n + q · log V) log n) hai aur extra space O(n log n) hai.

Aam galti: Sirf shuru ke mass se halke tukde lena, ya mass ke liye int rakhna.

**Jab total jo leta hai usse badhta hai, to value ke kram me walk jaldi khatam hoti hai.**
