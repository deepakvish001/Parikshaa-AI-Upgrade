## Samasya

**Har island ko level do taaki vaade nibhein aur costs aur losses ka total sabse chhota ho.**

```text
Input     Output
3 2 2     11
1 8
9 2
5 5
1 2 1 3
2 3 1 0
```

Levels 1, 2 aur 1 par cost 8 hai aur 3 ka ek loss; 11 se sasta koi aur chunaav nahi.

## Samasya samjho

- Loss farak ke saath badhta hai aur sirf ek disha me lagta hai.
- Vaada farak par pakki seema hai, negative bhi ho sakti hai.
- Jawab 32 bit se bada ho sakta hai.

> **Note:** Sirf ek level ho to chunne ko kuch nahi, aur negative vaada nibh nahi sakta.

## Hal tak pahuncho

### Example 1: do islands, teen levels

Island A ki cost 0, 4, 9 aur B ki 9, 4, 0 ho, aur B ke A se upar hone par har level 1 ka loss. A = 1 aur B = 3 par 0 plus farak ke 2, yaani 2. Dono level 2 par 8 lagta hai.

**Kyun ye example?** Isse dikhta hai ki loss bharna sehmat hone se kaafi sasta ho sakta hai.

### Brute force

K ki power n saare assignments try karo aur har condition check karo. 40 islands aur 20 levels par ye namumkin hai.

### Optimal

Island u ke liye "u ka level kam se kam k" wale nodes banao. Pehla source hai, aur level K ke baad sink. k se k+1 wali chain edge ki capacity level k ki cost hai, aur ulti edge infinite, to cut har chain ko ek hi baar kaatta hai. Loss w, k = 2 se K tak "u kam se kam k" se "v kam se kam k" ki edge hai: farak jitni hi edges kat-ti hain. Vaada kehta hai ki u kam se kam k ho to v kam se kam k minus w ho, ek infinite edge, ya wo level K se upar ho to sink tak edge. Maximum flow jawab hai, aur infinite flow ka matlab -1.

## Code likho

Input padho, `leastTrouble` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:island-ice-price-levels-peace-run]]

Time complexity O(V² · E) at worst, much faster in practice, with V about n · K hai aur extra space O(V + E) hai.

Aam galti: ulti infinite edges bhoolna, jisse chain do baar kat jaati hai aur wo losses bach jaate hain jo dene the.

**Difference penalties wale ordered chunaav level chains par minimum cut hain.**
