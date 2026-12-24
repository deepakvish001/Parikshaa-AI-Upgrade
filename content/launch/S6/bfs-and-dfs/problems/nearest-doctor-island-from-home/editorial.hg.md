## Samasya

**Sabse paas wala doctor island, barabari me chhota number, aur uski rides batao.**

```text
Input     Output
7 6 1 2   4 2
6 4
1 3
1 2
3 6
2 4
4 5
6 7
```

Island 3 aur 2 ghar se 1 ride par hain. Island 6 aur 4, 2 rides par hain aur dono par doctor hai. To jawab island 4, 2 rides.

## Samasya samjho

- Paas hona rides se gina jaata hai, island number se nahi.
- Island number sirf barabar doori wale islands me faisla karta hai.
- Koi reachable doctor na ho to -1.

> **Note:** Queue island 4 se pehle island 6 mil sakti hai, chahe dono barabar door hon.

## Hal tak pahuncho

### Example 1: galat kram me mila tie

Ferries 1-5 aur 1-2 lo aur doctors 5 aur 2 par. Dono 1 ride door. Queue pehle 5 se mil sakti hai. Pairs (1, 5) aur (1, 2) ki tulna island 2 chunti hai.

**Kyun ye example?** Isse dikhta hai ki queue ke pehle mile doctor par rukna safe nahi.

### Brute force

Saari ferries baar baar padhkar ride ginti ghatao, phir har doctor check karo. Lambi chain me bahut zyada baar padhna padta hai.

### Optimal

s se queue search karo aur har island ki rides likho. Phir doctor list ek baar dekho. Unreachable chhodo, aur rides aur number ki sabse achhi pair rakho.

## Code likho

Input padho, `nearestDoctor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nearest-doctor-island-from-hom-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: queue ko jo doctor island pehle mile wahi lauta dena.

**Pehle saari distances lo, phir tie ka niyam lagao.**
