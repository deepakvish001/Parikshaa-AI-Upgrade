## Samasya

**Students ki har jodi ke liye un buses ko gino jinme dono baithe, aur sab jodo.**

```text
Input   Output
4 3     4
2 1 2
1 1
2 2 1
1 3
```

Bus 1 me student 1, 2, 3 hain, yaani 3 jodi. Bus 2 me student 1 aur 3 hain, yaani 1 jodi. Bus 3 me ek hi sawaar hai. Sum 4 hai.

## Samasya samjho

- Har list ek student ki hai, par sum ke liye sirf bus numbers matter karte hain.
- Ek list me ek bus zyada se zyada ek baar likhi hai.
- Koi bus share na ho to `0` print karo.

> **Note:** Double counting yaani ek hi cheez ko do tareeke se ginna. Yahan cheez hai (students ki jodi, unki common bus).

## Hal tak pahuncho

### Example 1: do buses

Bus 5 me 4 sawaar aur bus 9 me 3 sawaar lo. Bus 5 se 6 jodi banti hain aur bus 9 se 3. Jo jodi dono buses me hai wo har bus ke liye ek baar ginti hai, aur sum yahi maangta hai. Sum 9 hai.

**Kyun ye example?** Isse dikhta hai ki ek jodi do buses ke neeche aa sakti hai, aur ye sahi hai, repeat nahi.

### Brute force

Students ki har jodi lo aur unki lists milao. 100000 students me karib 5 billion jodiyan hain.

### Optimal

Saare (student x, student y, bus) triples dekho jahan dono us bus me baithe. Jodiyon se ginne par wahi sum milta hai jo chahiye. Buses se ginne par `r` sawaar wali bus se `r * (r - 1) / 2` milta hai. Dono ek hi triples ginte hain, to barabar hain. Rides padhte waqt bus ka naya sawaar har purane sawaar ke saath ek naya triple banata hai, to `riders[bus]` jodo aur phir use badhao.

## Code likho

Input padho, `sharedRides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-shared-bus-rides-every-p-run]]

Time complexity O(n + total rides + b) hai aur extra space O(b) hai.

Aam galti: `r * (r - 1)` lagana, jo har jodi ko do baar ginta hai, ya 32-bit sum rakhna.

**Jodiyan bahut zyada hon to doosri taraf se gino.**
