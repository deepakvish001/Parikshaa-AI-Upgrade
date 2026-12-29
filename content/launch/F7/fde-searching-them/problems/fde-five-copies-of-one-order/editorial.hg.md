## Samasya

**Chhoti screen ko alag alag cheezon se bharo, sabse achhi pehle, aur phir bhi batao ki copies kahan hain.**

```text
Input
2
{"hits": [{"id": "WCD/1", "scheme": "cycle", "text": "Every girl of class 9 gets a cycle."}, {"id": "WCD/2", "scheme": "cycle", "text": "Every girl of class 9 gets a new cycle."}, {"id": "EDU/7", "scheme": "hostel", "text": "Rooms near the school."}], "k": 2, "per": 2, "same": 60}
{"hits": [], "k": 3, "per": 1, "same": 50}

Output
[{"also": ["WCD/2"], "id": "WCD/1"}, {"also": [], "id": "EDU/7"}]
[]
```

WCD/2 mein WCD/1 ke hi words hain aur ek zyada, isliye wo WCD/1 ke neeche jaata hai. Jo jagah wo leta, wahan hostel dikhta hai.

## Samasya samjho

- Copy wala sawaal pehle aata hai; copy kabhi intezaar nahi karti aur apni scheme ka hissa kharch nahi karti.
- Hissa sirf round 1 ke liye hai: khaali jagah kisi ke kaam ki nahi.
- Copies alag schemes ke beech bhi milti hain, kyunki offices ek hi order ko alag naam se rakhte hain.

> **Note:** Vectors ho to common words ki jagah cosine le sakte ho. Dono rounds waise hi rehte hain.

## Hal tak pahuncho

### Example 1: `k` 3, `per` 1, `same` 50, chaar hits

Pension ka P1 `a b` dikhta hai. Pension ka P2 `c d` intezaar karta hai. Cycle ka C1 `c d e` dikhta hai. Pension ka P3 `f` intezaar karta hai. Round 2 mein P2 ke C1 ke saath 3 mein se 2 words common hain aur wo usse judta hai. P3 aakhri jagah leta hai.

**Kyun ye example?** Ye dikhata hai ki round 2 mein copies phir kyun dhoondhni hain: jab P2 ko alag rakha tha, tab C1 wahan tha hi nahi.

### Brute force

Copies wale saare jodon ki table likho, aur har hit ka ek state. List par do baar chalo aur jo hota hai note karo. Har niyam table se padha ja sakta hai, par saare jode milane padte hain.

### Optimal

Ek function hits ki list par ek hisse ke saath chalta hai. Wo dikhaye hue hits se unke kram mein milata hai aur pehli copy par rukta hai; phir hissa dekhta hai; phir dikhata hai. Wo intezaar walon ko lautata hai, aur unke saath `k` hisse par phir bulaya jaata hai.

## Code likho

Input padho, `varied` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · k · w) per case, with n hits of w words hai aur extra space O(n · w) hai.

Aam galti: Hisse ko pakki limit bana dena. Caller sirf ek scheme ke baare mein pooche, to screen par ek line aur chaar khaali jagah rehti hain.

**Variety tay karti hai ki pehle kaun jaaye, ye nahi ki kaun ja hi sakta hai.**
