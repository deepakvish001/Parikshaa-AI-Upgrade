## Samasya

**Top ke neeche ka ek folder chuno jise poora le jaane par data sabse barabar bate.**

```text
Input            Output
5                2 15
1 1 2 2
30 10 40 20 25
```

Folder 2 apne saath folder 4 aur 5 le jaata hai, kul 55 MB. Doosre phone par 70 MB rehte hain. Koi aur folder 125 ke aadhe ke itna paas nahi.

## Samasya samjho

- `size[i]` sirf folder `i` ki apni files ginta hai.
- Folder le jaane par uska poora subtree jaata hai.
- Folder 1 nahi le ja sakte.

> **Note:** Parents ke number bachchon se chhote hain.

## Hal tak pahuncho

### Example 1: folders ki ek line

Line 1, 2, 3 lo jinke sizes 2, 5, 6 hain. Neeche se folder 3 me 6, folder 2 me 11 aur folder 1 me 13. 2 le jaane par antar 9, 3 le jaane par 1. Jawab folder 3, antar 1.

**Kyun ye example?** Gehra folder jeetta hai, jabki wo doosre ke andar hai.

### Brute force

Har folder se upar tak chalo aur raaste me uska size jodo. 50000 folders ki line me karib 1 billion additions.

### Optimal

Agar subtree ka wazan `M` aur kul `T` hai, to antar `|T - 2M|` hai. To sirf subtree totals chahiye. Child ka number parent se bada hai, isliye `n` se `2` tak chalne par har folder parent me judne se pehle poora ho chuka hota hai. Phir 2 se `n` tak har folder aazmao, sabse chhota antar pehli baar wala rakho.

## Code likho

Input padho, `bestFolder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:split-app-folders-two-phones-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 2 se upar ki taraf jodna, jisse adhoore totals aage chale jaate hain.

**Pehle bachche, phir har cut ek subtraction hai.**
