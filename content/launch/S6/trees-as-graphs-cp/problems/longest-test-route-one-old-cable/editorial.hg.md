## Samasya

**Sabse lamba raasta nikaalo jisme zyada se zyada ek purani cable ho.**

```text
Input      Output
6          16
1 2 10 1
2 3 4 0
1 4 9 1
4 5 3 0
1 6 2 0
```

3 se 5 ka raasta 26 m hai par joint 1 ke paas ki do purani cables paar karta hai. Ek purani cable ke saath best 3-2-1-6, 16 m.

## Samasya samjho

- `old` har cable ka hai.
- Seema poore raaste par hai, har aadhe par alag nahi.
- Akela joint 0 lambai ka raasta hai.

> **Note:** Longest raaste wali do-walk trick is seema ko nahi maanti.

## Hal tak pahuncho

### Example 1: do arms jo dono purani nahi ho sakti

Joint 1 ke arms lo: 2 tak 8 m purani, 3 tak 6 m purani, 4 tak 1 m nayi. Do purani arms jodna mana hai. Best 8 + 1 = 9.

**Kyun ye example?** Sabse lambi do arms dono purani hain, to jawab me chhoti nayi arm aani padti hai.

### Brute force

Har joint se chalo aur doosri purani cable par ruk jao. Ye lagbhag n square steps hai.

### Optimal

Tree ko root karo. Har joint par `none` rakho, bina purani cable ka sabse lamba neeche ka raasta, aur `one`, zyada se zyada ek wala. Child cable inhe nayi arm banati hai. Use pehle wali arms se aise jodo ki sirf ek taraf purani cable ho, phir update karo. Neeche se upar chalo.

## Code likho

Input padho, `longestTest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-test-route-one-old-cab-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: do aisi arms jodna jinme dono me purani cable ho.

**Seema chhoti ho to har istemaal ki gayi matra ke liye ek best value rakho.**
