## Samasya

**Aise notes kaise banayein jo purani value yaad rakhein, abhi ki value dekhein aur apni reads ginein?**

```text
Input   Output
2 5     2 7 8 1
3 7     1 3 3 1
4 1 2   2 7 8 2
2 2
3 2
3 1
3 2
```

Dono cues ek hi call mein jude, scene 1 take 3 par aur scene 2 take 7 par. Scene 2 ke retake ke baad uska cue 7 aur phir 8 batata hai. Uski doosri read count 2 deti hai, jabki doosra cue abhi 1 par hai.

## Samasya samjho

- Doosra number cue bante waqt fix ho jaata hai; teesra number cue padhte waqt dekha jaata hai.
- Chautha number ek cue ka hai, na scene ka na batch ka.

> **Note:** loop variable `s` badalta hai, isliye lambda use seedha use nahi kar sakta.

## Hal tak pahuncho

### Example 1: do reads ke beech ek retake

Ek scene take 6 par. Cue banao: wo scene 1 aur take 6 copy karta hai aur naya counter leta hai. Padho: `1 6 6 1`. Retake, ab array mein 7 hai. Phir padho: `1 6 7 2`. Copy 6 hi rahi, array lookup ne badlav dekha.

**Kyun ye example?** ek hi cue jami hui value aur live value dono dikhata hai.

### Brute force

Har padhe gaye cue ka naam log mein likho aur har read par us naam ko log mein gino. Jawab sahi hai, par 40000 reads par ye kul lagbhag 800 million baar log par chalta hai.

### Optimal

Java lambda ko local variable tabhi capture karne deta hai jab wo effectively final ho, isliye `scene` aur `frozen` loop body ke andar banao; har round mein naye milte hain. Array reference `takes` nahi badalta, par uske andar ki values badal sakti hain, aur lambda unhe call ke waqt padhta hai. Counter ke liye loop ke andar `int[] reads = {0}` banao: reference final hai aur andar ka number badh sakta hai. Lambda ki body sirf `get()` par chalti hai, cue jodte waqt kabhi nahi.

## Code likho

Input padho, `addCues` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total cues + q) hai aur extra space O(cues) hai.

Aam galti: purane take ke liye lambda ke andar `takes[scene]` padhna, jo har retake ke saath khisakta hai.

**Lambda local values copy karta hai aur object references rakhta hai; socho tumhe kaunsa chahiye.**
