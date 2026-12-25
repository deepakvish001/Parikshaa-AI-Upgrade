## Samasya

**Signal ko tower 1 se tower n tak le jaane ka sabse tez tareeka batao, travel aur dial ghumana dono gin kar.**

```text
Input          Output
3 2 10 2 3 1   19
1 2 5 9
2 3 4 1
```

Ek hi route hai: 1, 2, 3. Pehle link ke liye dial neeche 9 par aur doosre ke liye upar 1 par jaata hai, to ghumane ke 6 aur 4, aur travel ke 5 aur 4.

## Samasya samjho

- Ghumane ka kharcha saath laaye channel aur chahiye wale channel par depend karta hai.
- Upar aur neeche ke daam alag hain, aur dial gol hai.
- Kisi tower par doosre channel ke saath dobara aa sakte ho.

> **Note:** Tower par matter karta hai jodi (tower, channel), sirf tower nahi.

## Hal tak pahuncho

### Example 1: ek busy tower

100 wale dial par tower 2 ke links channels 2, 50 aur 98 par hain. 2 ko 50 se, 50 ko 98 se aur 98 ko 2 se jodo. 98 se 2 tak ghera band karne wale edge se 4 step upar.

**Kyun ye example?** Kisi bhi channel par ghumana padosi channels par chalna hi hai, to teen edge-jodiyan saari jodiyon ka kaam kar deti hain.

### Brute force

(tower, channel) par Dijkstra jo tower ka har link try kare. 30000 links wale tower par kareeb 90 crore try, bahut slow.

### Optimal

Har (tower, channel) jiska link hai uske liye node banao, aur start ka bhi. Link apne channel wale do nodes ko t kharch se jodta hai. Har tower par channels sort karke ghere me har ek ko agle se jodo: upar a guna gap, neeche b guna gap. Is ghere par sabse chhota walk hi sabse sasta ghumana hai. (1, s) se Dijkstra chalao aur tower n ka pehla node milte hi ruko.

## Code likho

Input padho, `fastestSignal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:test-signal-tuning-dial-route-run]]

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: har tower ka ek hi best time rakhna. Dheere pahunchne wala accha channel aage jeet sakta hai.

**Jab saari jodiyan bahut zyada hon, to wo line ya ghera dhoondo jis par kharcha chalta hai.**
