## Samasya

**Tree ke kam se kam arrows ghumao taaki kisi directed walk me k se zyada edges na hon.**

```text
Input   Output
5 1     1
1 2
2 3
3 4
3 5
```

k = 1 par kisi hall me aane wala aur jaane wala dono arrow nahi ho sakte. Ek repaint kaafi hai, aur zero nahi, kyunki walk 1, 2, 3 maujood hai.

## Samasya samjho

- Corridors ek tree banate hain, to koi loop nahi.
- Sirf arrows ki disha badal sakti hai.
- Walk arrows ke saath chalta hai, to lamba tabhi hota hai jab arrows ek line me hon.

> **Note:** Walks ko seedha check karna mushkil hai, kyunki walk tree ke kai hisson se guzar sakta hai.

## Hal tak pahuncho

### Example 1: level wala idea

Line 1 se 2 se 3 se 4 me k = 2 par levels 0, 1, 2, 1 chuno. Pehle do arrows upar jaate hain, to rehte hain. Teesra level 2 se level 1 par jaata hai, to repaint hota hai. Ab sabse lamba walk 1, 2, 3 hai, 2 corridors ka.

**Kyun ye example?** Isse dikhta hai ki repaints ki ginti bas un arrows ki ginti hai jo upar ke level se neeche point karte hain.

### Brute force

Arrows ke saare 2^(n-1) sets try karo aur har baar sabse lamba walk naapo. Ye sirf chhote trees par chalta hai.

### Optimal

Agar har walk me k ya kam corridors hain, to har hall ko wahan khatam hone wale sabse lambe walk ki length do: 0 se k tak number jo har arrow ke saath badhta hai. Ulta bhi sahi hai: levels 0..k hon aur har arrow upar jaaye, to koi walk k se lamba nahi. To padosiyon ke alag levels chuno, aur har neeche point karne wale arrow ke liye 1 do. Tree par `cost[u][x]` u ke neeche ke kam se kam repaints hai jab uska level x ho. Child ke liye x se upar wale aur x se neeche wale levels ka minimum lo, aur jis taraf arrow galat hai wahan 1 jodo.

## Code likho

Input padho, `fewestTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-block-corridor-signs-shor-run]]

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: sirf walk lamba hone par greedy repaint karna, ya levels ka har pair try karna, jo n·k² leta hai.

**Directed graph me path ki length ki limit, har edge ke saath badhne wale levels ke barabar hai.**
