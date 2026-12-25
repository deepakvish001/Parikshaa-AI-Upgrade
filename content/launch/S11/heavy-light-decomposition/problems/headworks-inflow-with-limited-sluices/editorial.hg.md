## Samasya

**Jharne aur sluice limits badalte rahein, aur har junction ka outflow batana hai.**

```text
Input               Output
5 8                 10
1 1 2 2             3
1 2 3 4 5           11
100 6 100 100 100   8
3 1                 0
3 3
1 4 0
2 2 20
3 1
2 1 8
3 1
3 4
```

Junction 2 ko 9 milta hai aur 2 uska apna hai, par sluice 6 hi nikalne deta hai. To headworks se 10. Baad ke badlaav ise 11 aur phir 8 karte hain.

## Samasya samjho

- Outflow me `v` ka apna jharna aur neeche se aaya sab shaamil hai.
- Limit `cap[v]` total par lagti hai.
- Gira hua paani wapas nahi aata.

> **Note:** Upar ka bhara hua sluice badlaav ko nigal sakta hai, isliye farak aksar zero ho jaata hai.

## Hal tak pahuncho

### Example 1: limit jo badlaav chhupa deti hai

Line 1, 2, 3 lo, jharne 1, 1, 1 aur limits 10, 3, 10. Junction 3 se 1, junction 2 se 2, junction 1 se 3. Jharna 3 ko 8 karo: junction 2 par 3 ki limit lagti hai, to junction 1 se 4 niklega, 10 nahi.

**Kyun ye example?** Isse dikhta hai ki outflow seedha sum nahi, isliye badlaav ko raaste par bas jod nahi sakte.

### Brute force

Har sawaal par leaves se saare outflow dobara nikaalo: 20000 queries me har ek ke 20000 steps. v se ek-ek junction upar chadhna bhi lambi line par utna hi bura hai.

### Optimal

Tree ko heavy chains me todo. Junction v par y heavy child ka outflow hai, aur a = jharna plus light children ke outflow. Outflow min(cap, y + a) hai. Aise ek step ke baad doosra lagane se phir isi qism ka step banta hai: add jud jaate hain, aur limit upar wali limit aur (neeche wali limit + upar wala add) me se chhoti hai. To chain order par segment tree compositions rakhta hai, aur v ka outflow v se uski chain ke bottom tak ke composition ko 0 par lagane se milta hai. Badlaav ke baad leaf update karo, chain ke top ka outflow dobara nikaalo, aur farak parent ke light sum me jodo. Wahan phir yahi karo. Kisi bhi junction ke upar kareeb log n hi light edges hote hain, aur farak zero ho to ruk sakte ho.

## Code likho

Input padho, `sluiceOutflow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:headworks-inflow-with-limited-run]]

Time complexity O(n + q log² n) hai aur extra space O(n) hai.

Aam galti: parent ke light sum me farak jodne ki jagah use ek child ki value se badal dena.

**Jab tree DP ek child ka composable function ho, to heavy chains use dynamic bana dete hain.**
