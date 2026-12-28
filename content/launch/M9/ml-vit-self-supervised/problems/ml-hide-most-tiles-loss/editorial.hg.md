## Samasya

**Sabse zyada noise wali tiles chhupao, tokens ki table photo ke kram mein dobara banao, aur andaazon ko sirf chhupi tiles par naapo.**

```text
Input               Output
1                   1 0 1 0
4 2 2 1             2.817093
0.8 0.1 0.5 0.2
1 3 10 10 0 4 7 5
1 2
0.5
1 -1
```

Tile 1 aur 3 rehti hain, unki rows 1 aur 2 unhi jagahon par lautti hain, aur do chhupi tiles ke errors 2.123 aur 3.511 hain.

## Samasya samjho

- `enc` noise ke kram mein hai, isliye uski row 0 sabse kam noise wali tile ki hai.
- Saari chhupi tiles ek hi row baantti hain; unke andaaze sirf padosiyon se alag hote hain.
- Sapaat tile ka variance 0 hai; root ke neeche ka chhota number uska target 0 rakhta hai.

> **Note:** Lagbhag teen chauthai chhupane se kaam itna mushkil hota hai ki seekhne ko mile, aur encoder sasta rehta hai kyunki wo sirf ek chauthai padhta hai.

## Hal tak pahuncho

### Example 1: gol ghoomti teen tiles

Noise 0.3, 0.1, 0.2 aur keep 3 se kram 1, 2, 0 milta hai. `enc` ki rows a, b, c hain. Row a jagah 1 par jaati hai, b jagah 2 par, c jagah 0 par, isliye table c, a, b hai. Usi kram se rows padhne par b, c, a milta.

**Kyun ye example?** Gol ghoomti teen tiles mein kram aur uska ulta alag hote hain; do ki adla badli mein wo ek hi hain, aur galti chhupi rehti hai.

### Brute force

Ek ek tile lo aur loops se uska rank, padosi, andaaza aur error nikalo. Sahi hai, par 20000 tiles par dheema.

### Optimal

Stable argsort tile numbers ko noise ke kram mein deta hai. Ek table `hole` se bharo aur us kram ki pehli `keep` jagahon par `enc` likho: jagah par likhna sort ko ulta kar deta hai. Table ko dono taraf ek khiska kar jodo aur 3 se bhaag do, siron par 2 se, ek hi tile ho to 1 se. Har tile ko uske apne mean aur variance se normalise karo, aur jahan nishaan 1 hai wahan errors ka mean lo.

## Code likho

Input padho, `hidden_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N log N + N d P) hai aur extra space O(N (d + P)) hai.

Aam galti: Kram se padhna jahan usse likhna chahiye. Shapes barabar rehte hain, isliye galti sirf numbers batate hain.

**Chunne ke liye sort karo, lautane ke liye jagah par likho, aur sirf chhupa hua gino.**
