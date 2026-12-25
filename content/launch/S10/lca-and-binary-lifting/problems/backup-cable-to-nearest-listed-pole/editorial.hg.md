## Samasya

**Har list ke liye har listed pole se uske sabse paas wale doosre listed pole ki doori jodo.**

```text
Input       Output
6 2         19
1 1 2 2 3   16
4 3 2 6 5
3 3 4 6
3 2 4 6
```

Pehli list me sabse paas wali dooriyan pole 3 ke liye 5, pole 4 ke liye 9 aur pole 6 ke liye 5 hain. Doosri list me ye 2, 2 aur 12 hain.

## Samasya samjho

- Network ek tree hai aur kabhi badalta nahi.
- List me kam se kam do alag poles hote hain.
- Do cables ke beech common line har cable ke liye gini jaati hai.

> **Note:** List sizes ka sum chhota hai, isliye ek list ka kaam `k` par nirbhar hona chahiye, `n` par nahi.

## Hal tak pahuncho

### Example 1: list ke bahar wala junction

Pole 1 se 4, 1 aur 2 metre ki teen lines hain, aur teeno door wale poles listed hain. 1 m line wala pole baakiyon ke sabse paas hai: pehle se 5 m aur teesre se 3 m. To total 5 + 3 + 3 = 11 hai.

**Kyun ye example?** Saare partners ek aise pole par milte hain jo list me nahi hai, isliye us junction ko rakhna padta hai.

### Brute force

Har listed pole se poore network par walk shuru karo. 40000 listed poles ke saath ye 1.6 billion steps hain.

### Optimal

Poles ko depth-first order me number do. List ko is number se sort karo aur har padosi jode ka meeting pole jodo. Zyada se zyada 2k - 1 poles bante hain, aur har ek ka parent uska aur usse pehle wale ka meeting pole hai. Chhote tree ki edge ki length pole 1 se dooriyon ka antar hai. Har pole par uske do sabse paas wale listed poles rakho, jo alag poles hone chahiye. Unhe upar bhejo, phir neeche. Listed pole ke liye pehla wo khud hai, to partner doosra hai.

## Code likho

Input padho, `backupCable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:backup-cable-to-nearest-listed-run]]

Time complexity O((n + sum of k) log n) hai aur extra space O(n log n) hai.

Aam galti: neeche sirf best wala bhejna. Child ke liye wo best aksar child khud hota hai.

**Tree ko utna chhota karo jitna sawaal chhoota hai, phir ek nahi do jawab yaad rakho.**
