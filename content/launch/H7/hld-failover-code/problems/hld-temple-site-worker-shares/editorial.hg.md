## Samasya

**Workers ki tay ginti ko services me aise baanto ki dheemi services wo na le sakein jo doosron ko chahiye.**

```text
Input            Output
13               d1 run
4 2              d2 run
darshan 1 3 2    d3 run
rooms 1 3 1      d4 wait
new d1 darshan   r1 run
new d2 darshan   r2 wait
new d3 darshan   r3 refused
new d4 darshan   d1 done d4
new r1 rooms     r1 done r2
new r2 rooms     d2 done
new r3 rooms
end d1
end r1
end d2
```

`darshan` 3 pages par rukta hai, isliye `r1` ke aane par ek worker maujood hai. `d1` khatam hone par `d4` shuru ho sakta hai; `d2` khatam hone par koi wait nahi kar raha.

## Samasya samjho

- `most` ek service ke chaaron taraf deewar hai. `keep` ek service se vaada hai, aur wo baaki sabko baandhta hai.
- Khaali worker hamesha free nahi hota: wo us page ke liye rakha ho sakta hai jo abhi aaya nahi.
- Har service ki apni line hai, isliye `darshan` ki lambi line `prasad` ke page ko kabhi mana nahi karti.

> **Note:** Program ko nahi pata ki kaunsi service dheemi hai. Dheemi wahi hai jiske pages khatam nahi hote.

## Hal tak pahuncho

### Example 1: rakha hua worker

3 workers lo; `a` ka `keep` 0 aur `most` 3, `b` ka `keep` 1 aur `most` 3. `a` ke 2 pages chal rahe hain: claims 2 aur 1, kul 3. `a` ka teesra page unhe 3 aur 1 kar deta, isliye wo wait karta hai. `b` ka page uska claim 1 se 1 hi rakhta hai, isliye wo chalta hai.

**Kyun ye example?** `a` ka teesra page aane par ek worker khaali tha. Khaali workers ki seedhi ginti use de deti.

### Brute force

Saare pages ek list me rakho aur har faisle par phir gino. 3000 lines ke baad har faisla 3000 tak rows par chalta hai, aur har wait karte page ke liye phir se.

### Optimal

Service apne chalte pages aur apne `keep` me se bada number claim kare. Page tab shuru ho sakta hai jab uski service `most` se neeche ho aur is page ke saath gine claims ka jod workers se zyada na ho. Finish par wo services dhoondo jo page shuru kar sakti hain, phir line ka pehla page lo jo unme se kisi ka ho.

## Code likho

Ek `Workers` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(waiting pages) per call at most hai aur extra space O(running and waiting pages) hai.

Aam galti: Sirf line ke pehle page ko dekhna. Uski service apne `most` par ho to peeche sab wait karte hain jabki workers khaali hain, aur dheemi service ne aakhir site rok hi di.

**Har dependency ko ek deewar aur ek vaada do, aur kisi ki line ko doosre ke aage mat khada karo.**
