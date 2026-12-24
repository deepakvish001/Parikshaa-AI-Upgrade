## Samasya

**Tree me sabse lamba path dhoondho jo do alag jetties par shuru aur khatam ho.**

```text
Input           Output
7               17
0 0 0 1 1 1 0
1 1 2 2 3 3
4 2 3 6 5 30
```

Jagah 4, 5 aur 6 ki jetties me 5 aur 6 sabse door hain, 17 metre. 30 metre wala channel kisi jetty tak nahi jata, isliye kaam nahi aata.

## Samasya samjho

- Pehli ke baad har jagah ka ek channel kisi pehle wali jagah ki taraf hai, ek length ke saath.
- Sire sirf jetty wali jagah ho sakte hain, par ride kisi bhi jagah se guzar sakti hai.
- Lengths positive hain, to do alag jetties hamesha positive ride deti hain.

> **Note:** Tree ka aam sabse lamba path yahan kaafi nahi, kyunki uske sire bina jetty wali jagah ho sakte hain.

## Hal tak pahuncho

### Example 1: jagah 2 ke neeche ek fork

Jagah 1 se jagah 2 tak line lo, aur jagah 3 aur 4 dono jagah 2 ke neeche, channels 5, 6 aur 7 metre. Jetties 3 aur 4 par hain. Jagah 4 jagah 2 ko 7 ka raasta deti hai. Jagah 3 6 deti hai, aur 6 + 7 = 13. Jagah 2 jagah 1 ko 12 ka raasta deti hai, par jagah 1 ke paas jodne ko kuch nahi.

**Kyun ye example?** Best ride jagah 1 ko chhooti hi nahi. Isliye jawab har jagah par check karna padta hai.

### Brute force

Har jetty se poora tree search karo. 100000 jetties ho to ye karib 10 billion steps hain.

### Optimal

Har ride ki ek sabse upar wali jagah hoti hai, jahan se wo do taraf neeche jaati hai. down[v] ko v se neeche kisi jetty tak ka sabse lamba raasta maano: v par jetty ho to shuru me 0, kuch na ho to -1. Jagah n se jagah 2 tak chalo. Child down[v] + length[v] deta hai. Parent ke paas pehle se raasta ho to dono ka jod candidate hai. Phir parent bada raasta rakhta hai.

## Code likho

Input padho, `longestRide` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-boat-ride-between-jett-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har jagah ko 0 se shuru karna. Isse ride wahan khatam ho sakti hai jahan jetty nahi.

**Tree ke path wale sawaalon me do neeche jaate raaste sabse upar wale node par jodo.**
