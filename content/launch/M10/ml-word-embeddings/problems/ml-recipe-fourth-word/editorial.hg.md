## Samasya

**Pehle shabd se doosre ka kadam teesre shabd par dohrao, aur wo doosra shabd dhoondho jo us disha mein sabse zyada dekhta hai.**

```text
Input   Output
1       3 0.911108
5 2 1
5 0
3 4
0 5
-3 4
4 -3
0 1 2
```

Target (-0.4, 1.8) lagbhag seedha upar dekhta hai; shabd 2 sabse paas hai par diya hua hai, isliye shabd 3 jawab hai.

## Samasya samjho

- Sirf disha maayne rakhti hai: target banne se pehle shabd lambai 1 par laaye jaate hain.
- Target khud lambai 1 ka nahi hai, isliye score uski lambai se bhaag deta hai.
- Zero vector ka score 0 hai, jo ulti taraf dekhne wale shabdon se phir bhi jeet sakta hai.

> **Note:** Diye hue shabdon wala niyam na ho, to ye khel bahut baar doosra ya teesra shabd hi jawab mein de deta hai.

## Hal tak pahuncho

### Example 1: bahut alag lambai ke chaar vectors

Shabd (0, 2), (3, 0), (0, -4) ban jaate hain (0, 1), (1, 0), (0, -1). Target (1, -2) hai, lambai 2.236068. Khula shabd (1, -1) ka score 2.121320 / 2.236068 = 0.948683 hai. Khula shabd (5, 0) ka score 1 / 2.236068 = 0.447214 hai. Isliye (1, -1) jeetta hai.

**Kyun ye example?** Shabd (5, 0) kaafi lamba hai phir bhi haarta hai, kyunki lambai nahi ginti.

### Brute force

Har sawaal ke liye har shabd ke saath cosine nikaalo. 2000 sawaal, 3000 shabd aur 20 numbers par ye 120 million steps hain.

### Optimal

Saari rows ko ek baar lambai 1 par lao. Saare pehle, doosre aur teesre shabdon ki rows uthao aur targets ki ek table banao. Word table ke saath uska product har dot product deta hai. Har row ko apne target ki lambai se bhaag do. Diye hue shabd minus infinity kar do. Sabse bada score lo, phir uske paas ki pehli id.

## Code likho

Input padho, `fourth_words` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m V d) hai aur extra space O(m V) hai.

Aam galti: Vectors jaise hain waise hi unse target banana. Tab teenon mein sabse lamba vector lagbhag sab tay kar deta hai.

**Pehle disha, phir kadam, phir jo diya tha use bahar rakho.**
